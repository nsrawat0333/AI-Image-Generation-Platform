import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { preview } from '../assets';
import { getRandomPrompt } from '../utils';
import { FormField, Loader } from '../components';

const CreatePost = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    prompt: '',
    photo: '',
  });

  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageSize, setImageSize] = useState('1024x1024');
  const [errors, setErrors] = useState({ name: '', prompt: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSurpriseMe = () => {
    const randomPrompt = getRandomPrompt(form.prompt);
    setForm({ ...form, prompt: randomPrompt });
  };

  const generateImage = async () => {
    // Validate prompt
    if (!form.prompt || form.prompt.trim().length < 3) {
      setErrors({ ...errors, prompt: 'Prompt must be at least 3 characters long' });
      toast.error('Please enter a valid prompt');
      return;
    }

    if (form.prompt) {
      try {
        setGeneratingImg(true);
        toast.loading('Generating your image...', { id: 'generating' });
        
        const response = await fetch('http://localhost:8080/api/v1/dalle', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: form.prompt,
            size: imageSize,
          }),
        });

        const data = await response.json();
        
        if (response.ok) {
          setForm({ ...form, photo: `data:image/jpeg;base64,${data.photo}` });
          toast.success('Image generated successfully!', { id: 'generating' });
        } else {
          toast.error(data.message || 'Failed to generate image', { id: 'generating' });
        }
      } catch (err) {
        console.error('Error generating image:', err);
        toast.error('Unable to generate image. Please try again.', { id: 'generating' });
      } finally {
        setGeneratingImg(false);
      }
    } else {
      toast.error('Please provide a prompt to generate an image');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const newErrors = {};
    if (!form.name || form.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    if (!form.prompt || form.prompt.trim().length < 3) {
      newErrors.prompt = 'Prompt must be at least 3 characters long';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix the errors in the form');
      return;
    }

    if (form.prompt && form.photo) {
      if (!form.name) {
        toast.error('Please enter your name');
        return;
      }
      
      setLoading(true);
      toast.loading('Sharing with community...', { id: 'sharing' });
      
      try {
        const response = await fetch('http://localhost:8080/api/v1/post', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...form }),
        });

        const data = await response.json();
        
        if (response.ok) {
          toast.success('Image shared successfully!', { id: 'sharing' });
          navigate('/');
        } else {
          toast.error(data.message || 'Failed to share image', { id: 'sharing' });
        }
      } catch (err) {
        console.error('Error sharing post:', err);
        toast.error('Unable to share. Please try again.', { id: 'sharing' });
      } finally {
        setLoading(false);
      }
    } else {
      toast.error('Please generate an image before sharing');
    }
  };

  return (
    <section className="max-w-7xl mx-auto">
      <div>
        <h1 className="font-extrabold text-[#222328] dark:text-white text-[32px]">Create</h1>
        <p className="mt-2 text-[#666e75] dark:text-gray-300 text-[14px] max-w-[500px]">Generate an imaginative image through DALL-E AI and share it with the community</p>
      </div>

      <form className="mt-16 max-w-3xl" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          <FormField
            labelName="Your Name"
            type="text"
            name="name"
            placeholder="Ex., john doe"
            value={form.name}
            handleChange={handleChange}
            error={errors.name}
          />

          <FormField
            labelName="Prompt"
            type="text"
            name="prompt"
            placeholder="An Impressionist oil painting of sunflowers in a purple vase…"
            value={form.prompt}
            handleChange={handleChange}
            isSurpriseMe
            handleSurpriseMe={handleSurpriseMe}
            error={errors.prompt}
          />

          {/* Image Size Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-200">
              Image Size
            </label>
            <select
              value={imageSize}
              onChange={(e) => setImageSize(e.target.value)}
              className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-[#6469ff] focus:border-[#6469ff] outline-none block w-full p-3"
            >
              <option value="256x256">256x256 (Small - Faster)</option>
              <option value="512x512">512x512 (Medium)</option>
              <option value="1024x1024">1024x1024 (Large - Best Quality)</option>
            </select>
          </div>

          <div className="relative bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 w-64 p-3 h-64 flex justify-center items-center">
            { form.photo ? (
              <img
                src={form.photo}
                alt={form.prompt}
                className="w-full h-full object-contain"
              />
            ) : (
              <img
                src={preview}
                alt="preview"
                className="w-9/12 h-9/12 object-contain opacity-40"
              />
            )}

            {generatingImg && (
              <div className="absolute inset-0 z-0 flex justify-center items-center bg-[rgba(0,0,0,0.5)] rounded-lg">
                <Loader />
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex gap-5">
          <button
            type="button"
            onClick={generateImage}
            className=" text-white bg-green-700 font-medium rounded-md text-sm w-full sm:w-auto px-5 py-2.5 text-center"
          >
            {generatingImg ? 'Generating...' : 'Generate'}
          </button>
        </div>

        <div className="mt-10">
          <p className="mt-2 text-[#666e75] dark:text-gray-300 text-[14px]">** Once you have created the image you want, you can share it with others in the community **</p>
          <button
            type="submit"
            className="mt-3 text-white bg-[#6469ff] hover:bg-[#5558e3] font-medium rounded-md text-sm w-full sm:w-auto px-5 py-2.5 text-center transition-colors duration-200"
          >
            {loading ? 'Sharing...' : 'Share with the Community'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreatePost;
