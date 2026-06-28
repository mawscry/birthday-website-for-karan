import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import "../assets/css/card.css";
import { Link } from 'react-router-dom'; 

function Card() {
  const [cardClass, setCardClass] = useState("");
  const [isCardOpened, setIsCardOpened] = useState(false);
  const timerRef = useRef(null);

  const toggleCard = () => {
    if (cardClass === "" || cardClass === "close-half") {
      setCardClass("open-half");
      setIsCardOpened(true); 
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("open-fully");
        timerRef.current = null;
      }, 1000);
    } else {
      setCardClass("close-half");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("");
        timerRef.current = null;
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-clip">
    <div className="w-[400px]  h-screen flex flex-col items-center justify-center">
      <motion.div  initial={{ opacity: 0, visibility: "hidden" }}
          animate={{ opacity: 1, visibility: "visible" }}
          transition={{duration: 1.2}}>
      <div id="card" className={`${cardClass}`} onClick={toggleCard}>     
        <div id="card-inside">
          <div className="wrap">
            <p>Happy 22nd Birthday, Karan, my love💌!</p>
            <p>Today is your special day, and there are so many things I wannna tell you, yet words never seem enough.</p>
            <p>
              You are one of the smartest people I know, and I truly admire your intelligence. You have the kindest heart I've ever known, and the way you care for the people around you is something I truly admire. And of course, you'll always be the most handsome man in my eyes💝
            </p>
            <p>
             As you turn 22, I pray that your thesis goes smoothly and every challenges become easier to overcome. I can't wait to see you with your S.Kom. degree😆 Hope life is always gentle with you, and your dreams continue to find their way to you astungkara.
            </p>
            <p>
              Thank you for always being patient with me. Loving you has been one of the greatest blessings in my life
            </p>
            <p>
              Lastly, thank you for existing and for letting me be part of your life. Happy birthday, sayang!💖
            </p>
            <p> Btw maaf ya kalau websitenya jelek, first time ngoding kinda nervous, but I hope u like it😋</p>
            <p className="signed">With love, Sukma</p>
          </div>
        </div>

        <div id="card-front">
          <div className="wrap">
            <h1>There is a letter for you! Let's open it up!</h1>
          </div>
        </div>
    </div>

      </motion.div>

    {/* prone to bugs */}
      {isCardOpened && (
        <motion.div className="-mt-[3rem]" initial={{ opacity: 0, visibility: "hidden" }}
        animate={{ opacity: 1, visibility: "visible" }}
        transition={{duration: 1.2}}> 
        <Link to ='/cake'>
        <p className="-mt-[4rem] px-7 py-3 bg-customBlue text-white font-medium text-base rounded-full hover:bg-blue-600">
            Let's Blow Your Candles
          </p>
        </Link>
            
        </motion.div>
         
        )}

    </div>
    
    </div>
    
  );
}

export default Card;