import '../styles/Hero.css'


// import { useLayoutEffect, useRef } from "react";
// import { gsap } from "gsap";

import battle from "../assets/images/battle.jpg";
import lgdc from "../assets/images/LGDC.jpg";
import nexus25 from "../assets/images/nexus-25.jpg";
import sync25 from "../assets/images/sync-25.jpg"

export default function Hero() {
    // const heroRef = useRef<HTMLDivElement>(null);

    // useLayoutEffect(() => {
    //     const ctx = gsap.context(() => {
    //         gsap.from(".hero img", {
    //             opacity: 0,
    //             scale: 0.7,
    //             y: 80,
    //             rotation: 15,
    //             duration: 1,
    //             stagger: 0.2,
    //             ease: "back.out(1.7)",
    //         });
    //     }, heroRef);

    //     return () => ctx.revert();
    // }, []);
    return (
        <div className="hero">
            <h1>hey, i am dulsara _</h1>
            <p>
                Self taught student developer
                <br /><br />
                from Kandy, Sri Lanka
            </p>

            <img src={battle} alt="Battle" className='one' />
            <img src={nexus25} alt="Battle" className='two'/>
            <img src={sync25} alt="Battle" className='three'/>
            <img src={lgdc} alt="LGDC" className='four'/>
        </div>
    )
}