import { useState, useEffect } from 'react';
import { ref, uploadBytes, listAll, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, onSnapshot } from 'firebase/firestore';
import { storage, db } from './firebase-config';
import './Gallery.css';

const AddGallery = () => {
  const [imageUpload, setImageUpload] = useState(null);
  const [imageList, setImageList] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [postTitle, setPostTitle] = useState('');

  // Reference to the images folder in Firebase Storage
  const imagesListRef = ref(storage, 'images/');
  // Reference to the Firestore collection
  const postsCollectionRef = collection(db, 'posts');

  // Fetch images from storage and listen for changes
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        const response = await listAll(imagesListRef);
        
        const urls = await Promise.all(
          response.items.map(async (item) => {
            const url = await getDownloadURL(item);
            return {
              name: item.name,
              url: url
            };
          })
        );
        
        setImageList(urls);
      } catch (error) {
        console.error("Error fetching images: ", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, []);

  // Listen for new posts in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(postsCollectionRef, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === "added") {
          console.log("New post: ", change.doc.data());
        }
      });
    });

    return () => unsubscribe();
  }, []);

  const uploadImage = () => {
    if (imageUpload == null) return;
    
    setIsLoading(true);
    const imageRef = ref(storage, `images/${imageUpload.name}`);
    
    uploadBytes(imageRef, imageUpload).then((snapshot) => {
      getDownloadURL(snapshot.ref).then((url) => {
        setImageList((prev) => [...prev, { name: imageUpload.name, url }]);
        setIsLoading(false);
      });
    }).catch((error) => {
      console.error("Upload failed: ", error);
      setIsLoading(false);
    });
  };

  const handlePostImage = async () => {
    if (!selectedImage) return;
    
    try {
      setIsLoading(true);
      await addDoc(postsCollectionRef, {
        title: postTitle,
        imageUrl: selectedImage.url,
        createdAt: new Date()
      });
      
      alert('Image posted successfully!');
      setPostTitle('');
      setSelectedImage(null);
    } catch (error) {
      console.error("Error posting image: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="gallery-container">
      <h1>Image Gallery</h1>
      
      <div className="upload-section">
        <input 
          type="file" 
          onChange={(e) => setImageUpload(e.target.files[0])}
          accept="image/*"
        />
        <button onClick={uploadImage} disabled={isLoading}>
          {isLoading ? 'Uploading...' : 'Upload Image'}
        </button>
      </div>
      
      <div className="gallery-grid">
        {imageList.map((image, index) => (
          <div 
            key={index} 
            className={`gallery-item ${selectedImage?.url === image.url ? 'selected' : ''}`}
            onClick={() => setSelectedImage(image)}
          >
            <img src={image.url} alt={image.name} />
            <p>{image.name}</p>
          </div>
        ))}
      </div>
      
      {selectedImage && (
        <div className="post-section">
          <h2>Post Selected Image</h2>
          <div className="selected-image-preview">
            <img src={selectedImage.url} alt="Selected" />
          </div>
          <input
            type="text"
            placeholder="Enter post title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
          />
          <button onClick={handlePostImage} disabled={isLoading}>
            {isLoading ? 'Posting...' : 'Post Image'}
          </button>
        </div>
      )}
    </div>
  );
};

export default AddGallery;