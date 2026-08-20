const IMGBB_API_KEY = '7abf8e621d60f0c4dff7342dd16a4a70';

/**
 * Upload an image file or base64 string to ImgBB
 * @param {File|Blob|string} imageFile - The file to upload
 * @returns {Promise<{success: boolean, url: string, data?: object, error?: string}>}
 */
export async function uploadImageToImgBB(imageFile) {
  try {
    const formData = new FormData();
    formData.append('key', IMGBB_API_KEY);

    if (imageFile instanceof File || imageFile instanceof Blob) {
      formData.append('image', imageFile);
    } else if (typeof imageFile === 'string') {
      // If it's a base64 string, strip prefix if needed
      const base64Clean = imageFile.replace(/^data:image\/[a-z]+;base64,/, '');
      formData.append('image', base64Clean);
    } else {
      throw new Error('Invalid image format. Expected File, Blob or base64 string.');
    }

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      return {
        success: true,
        url: result.data.display_url || result.data.url,
        thumbUrl: result.data.thumb?.url || result.data.display_url,
        deleteUrl: result.data.delete_url,
        data: result.data,
      };
    } else {
      throw new Error(result.error?.message || 'Failed to upload image to ImgBB.');
    }
  } catch (error) {
    console.error('ImgBB upload error:', error);
    return {
      success: false,
      url: null,
      error: error.message || 'Image upload failed',
    };
  }
}
