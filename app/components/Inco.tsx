"use client"

import { log } from 'console';
import react, { useEffect } from 'react';

const Inco = () => {
    const handler = () => {
        useEffect(()=> {
            console.log("clicked");
        }, [])
    }
  return (
    <div>
      <button onClick={handler}>
        click me
      </button>
    </div>
  );
};

export default Inco