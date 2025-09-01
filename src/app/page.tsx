'use client'

import { useEffect, useRef } from "react"
import axios, { AxiosResponse } from "axios"
export default function Home() {

  const inputRef = useRef<HTMLInputElement>(null)

  async function setDb() {
    const res: AxiosResponse = await axios.get('/api/pinecone', {});
    alert(res.data.message)
  }

  async function setData() {
    const res: AxiosResponse = await axios.get('/api/pinecone/data', {})
    alert(res.data.message)
  }

  async function query() {
    const query = inputRef?.current?.value
    const res: AxiosResponse = await axios.post('api/pinecone/data', {
      query: query
    })
    console.log(res.data.message)
    const array = res.data.array
    // console.log(array)
    array.forEach((hit: any) => {
      console.log(`id: ${hit._id}, score: ${hit._score}, subject: ${hit.fields.subject}, text: ${hit.fields.content}, communicator: ${hit.fields.communicator}, type: ${hit.fields.type}`);
    })
  }

  return <div className="w-screen h-screen flex justify-center items-center text-white">
    <div className="border border-amber-100 p-4">
      <input ref={inputRef} type="text" className="outline-none" placeholder="type here" />
      <button className="bg-red-200 text-black cursor-pointer mr-2 p-2" onClick={setDb}>Set Db</button>
      <button className="bg-red-200 text-black cursor-pointer mr-2 p-2" onClick={setData}>Set Data</button>
      <button className="bg-red-200 text-black cursor-pointer p-2" onClick={query}>Query</button>
    </div>
    <div>
    <div className="ml-10 border-2 border-blue-300 p-5 text-blue-300 hover:border-violet-300 hover:[&>p]:text-violet-300 duration-200 [&>p]:duration-200">
      <p>Hello there !</p>
      <p>I am Rohan Lenka</p>
    </div>
    </div>
  </div>
}