"use client"
import React, { useEffect } from 'react'

const Hero = () => {
    useEffect(()=>{
        new FinisherHeader({
  "count": 6,
  "size": {
    "min": 1100,
    "max": 1300,
    "pulse": 0
  },
  "speed": {
    "x": {
      "min": 0.1,
      "max": 0.3
    },
    "y": {
      "min": 0.1,
      "max": 0.3
    }
  },
  "colors": {
    "background": "#9138e5",
    "particles": [
      "#6bd6ff",
      "#ffcb57",
      "#ff333d"
    ]
  },
  "blending": "overlay",
  "opacity": {
    "center": 1,
    "edge": 0.1
  },
  "skew": 0,
  "shapes": [
    "c"
  ]
});
    },[])
  return (
    <div>
       <section className="hero header finisher-header" >
        <h1>Welcome to our Store</h1>
          <button className="shop">Shop Now</button>
      </section> 
    </div>
  )
}

export default Hero