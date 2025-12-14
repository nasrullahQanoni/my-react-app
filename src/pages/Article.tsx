import React from 'react'
import { useEffect } from 'react/cjs/react.production'

const Article = ({id}) => {
    useEffect(() => {
        console.log(id)
    }, [id])
    
  return (
    <div>Article</div>
  )
}

export default Article