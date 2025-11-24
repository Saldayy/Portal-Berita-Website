import axios from "axios"
import { useEffect, useState } from "react"
import PageLayout from "./PageLayout.jsx"

export default function HomePage() {
  const [newsList, setNewsList] = useState([])
  const [mostRead, setMostRead] = useState([])
  const [bola, setBola] = useState([])

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/articles")
      .then((res) => setNewsList(res.data))
      .catch((err) => console.error("Gagal fetch berita:", err))

    axios
      .get("http://localhost:3000/api/articles/most-read")
      .then((res) => setMostRead(res.data))
      .catch((err) => console.error("Gagal fetch most read:", err))

    axios
      .get("http://localhost:3000/api/articles/bola")
      .then((res) => setBola(res.data))
      .catch((err) => console.error("Gagal fetch bola:", err))
  }, [])

  return <PageLayout newsList={newsList} mostRead={mostRead} bola={bola} />
}
