import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./CatImage.module.css";

const CAT_API_URL = "https://api.thecatapi.com/v1/images/search";

function CatImage() {
  const [imageUrl, setImageUrl] = useState("");

  const fetchCatImage = async () => {
    try {
      const response = await axios.get(CAT_API_URL);
      setImageUrl(response.data[0].url);
    } catch (error) {
      console.error("Ошибка при загрузке котика:", error);
    }
  };

  useEffect(() => {
    fetchCatImage();
  }, []);

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Random Cat Image</h1>

      <div className={styles.imageWrapper}>
        {imageUrl && (
          <img src={imageUrl} alt="Random Cat" className={styles.image} />
        )}
      </div>

      <button onClick={fetchCatImage} className={styles.button}>
        Load New Image
      </button>
    </div>
  );
}

export default CatImage;
