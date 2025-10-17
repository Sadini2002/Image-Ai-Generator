import React, { useState } from 'react'
import axios from 'axios'

export const ImageGenarator = () => {
    const [prompt, setPrompt]=useState('');
    const [imageUrl, setImageUrl]=useState('');
    const [loading, setLoading]= useState('');

    const generateImage = async () => {
        setLoading(true);
        try {
          const response = await axios.post(
            'https://api.openai.com/v1/images/generations',
            {
              prompt,
              n: 1,
              size: "512x512"
            },
            {
              headers: {
                'Authorization': `Bearer YOUR_OPENAI_API_KEY`,
                'Content-Type': 'application/json'
              }
            }
          );
          setImageUrl(response.data.data[0].url);
        } catch (err) {
          console.error('Error generating image:', err);
        }
        setLoading(false);
      };

  return (
    <>
     <div style={{ padding: 20 }}>
      <h1>Image AI Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter image prompt..."
        style={{ width: '300px', padding: '10px' }}
      />
      <button onClick={generateImage} style={{ padding: '10px', marginLeft: '10px' }}>
        Generate
      </button>
      {loading && <p>Generating image...</p>}
      {imageUrl && <img src={imageUrl} alt="Generated" style={{ marginTop: '20px', width: '512px' }} />}
    </div>
  


    
    
    
    </>
    
  )
}
