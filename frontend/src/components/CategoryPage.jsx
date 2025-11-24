import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import PageLayout from "./PageLayout"

export default function CategoryPage() {
  const { category } = useParams()
  const [newsList, setNewsList] = useState([])

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/articles/category/${category}`)
      .then((res) => setNewsList(res.data))
      .catch((err) => console.error("Gagal fetch berita:", err))
  }, [category])

  return <PageLayout newsList={newsList} />
}
