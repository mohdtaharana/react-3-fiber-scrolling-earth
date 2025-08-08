
// import { Suspense,useRef } from "react";
// import "./App.css";
// import { Canvas } from "@react-three/fiber";
// import SceneEarth from "./SceneEarth";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useEffect } from "react";

// gsap.registerPlugin(ScrollTrigger);


// function App() {
//  const mainRef = useRef(null);
//   const sceneRef = useRef(null);

//   useEffect(() => {

// var tl = gsap.timeline({scrollTrigger:{
//   trigger: mainRef.current,
//   start: "top top",
//   end: "bottom bottom",
//   scrub: true,
//   // pin: true,
//   // markers: true
// }})
//  tl.to(sceneRef.current,{
//   x:'-25vw',
//   ease: 'none',
//   y:'100vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'25vw',
//   ease: 'none',
//   y:'200vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'-25vw',
//   ease: 'none',
//   y:'300vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'25vw',
//   ease: 'none',
//   y:'100vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'-25vw',
//   ease: 'none',
//   y:'500vh',

//  })



//   },[]);
//   return (
//     <main ref = {mainRef} className="overflow-x-hidden">
//       <Suspense
//         fallback={
//           <div className="fixed inset-0 grid place-items-center bg-black text-white">
//             Loading...
//           </div>
//         }
//       >
//         <section className="relative grid place-items-center h-[100vh]">
//           <p className="text-white text-center absolute top-[5%] mx-4 w-fit text-8xl font-bold">
//             Apple Watch
//           </p>
//           <p className="text-white text-center absolute bottom-[5%] mx-4 w-fit text-8xl font-bold">
//             Ultra 2
//           </p>

//           <div ref={sceneRef} className="h-[100vh] w-[100vw] text-white">
//             <Canvas >
//               <SceneEarth />  
//               </Canvas>
//           </div>
//         </section>

//         <section className=" relative flex items-center justify-evenly h-[100vh]">
//           <p className="w-[50%] border-0 border-red-700"></p>

//           <p className="text-white w-[50%] text-center px-4 text-4xl font-semibold">
//             Effortlessly scroll, zoom, and navigate with the re-engineered 
//             Digital Crown, now more precise than ever.
//           </p>
//         </section>

//         <section className=" relative flex items-center justify-evenly h-[100vh]">
//           <p className="text-white order-1 w-[50%] text-center px-4 text-4xl font-semibold">
//             Built for adventure, the rugged straps are as tough as you are,
//             ready for any challenge.
//           </p>
//           <p className="w-[50%] order-2"></p>
//         </section>

//         <section className=" relative flex items-center justify-evenly h-[100vh]">
//           <p className="w-[50%] border-0 border-red-700"></p>

//           <p className="text-white w-[50%] text-center px-4 text-4xl font-semibold">
//             The brightest display ever on an Apple Watch, so you can see it
//             clearly even under the harshest sun.
//           </p>
//         </section>
//       </Suspense>
//     </main>
//   );
// }

// export default App;

// import { Suspense,useRef } from "react";
// import "./App.css";
// import { Canvas, useFrame } from "@react-three/fiber";
// import SceneEarth from "./SceneEarth";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useEffect } from "react";

// gsap.registerPlugin(ScrollTrigger);

// function App() {

//   const mainRef = useRef(null);
//   const sceneRef = useRef(null);

//   useEffect(() => {

// var tl = gsap.timeline({scrollTrigger:{
//   trigger: mainRef.current,
//   start: "top top",
//   end: "bottom bottom",
//   scrub: true,
//   // pin: true,
//   markers: true
// }})
//  tl.to(sceneRef.current,{
//   x:'-50vw',
//   ease: 'none',
//   y:'100vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'0vw',
//   ease: 'none',
//   y:'200vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'-50vw',
//   ease: 'none',
//   y:'300vh',

//  })
//   tl.to(sceneRef.current,{
//   x:'-10vw',
//   ease: 'none',
//   y:'415vh',

//  })

 






//   },[]);
//   return (
//     <main ref={mainRef} className="overflow-x-hidden bg-black text-white">
//       <Suspense
//         fallback={
//           <div className="fixed inset-0 grid place-items-center bg-black text-white">
//             Loading...
//           </div>
//         }
//       >
//         {/* Section 1 */}
//         <section className="h-[100vh] flex items-center justify-between px-12">
//           <div className="w-1/2 flex flex-col justify-center">
//             <h1 className="text-5xl font-bold mb-6">Empowering Global Enterprises</h1>
//             <p className="text-lg text-gray-300 mb-6">
//               From Marble to Marketing — Your Partner in Global Trade, Digital
//               Innovation, and Real Estate Growth.
//             </p>
//             <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg w-fit">
//               Start Your Journey
//             </button>
//           </div>
//           <div className="w-1/2 h-screen " ref={sceneRef}>
//           <Canvas >
//             <SceneEarth />
//           </Canvas>
//           </div>
//         </section>


//         {/* Section 2 */}
//         <section className="h-[100vh] flex items-center justify-between px-12 bg-gray-900">
//           <div className="w-1/2"></div>
//           <div className="w-1/2 flex flex-col justify-center">
//             <h2 className="text-4xl font-bold mb-6">Over 10 Years of Cross-Sector Experience</h2>
//             <p className="text-lg text-gray-300">
//               Our team blends expertise in technology, trade, logistics, and design to
//               deliver innovative solutions worldwide.
//             </p>
//           </div>
//         </section>

//         {/* Section 3 */}
//         <section className="h-[100vh] flex items-center justify-between px-12">
//           <div className="w-1/2 flex flex-col justify-center">
//             <h2 className="text-4xl font-bold mb-6">Explore Our Solutions</h2>
//             <ul className="space-y-3 text-lg text-gray-300">
//               <li>Export & Trade Tech</li>
//               <li>Digital Marketing & Software</li>
//               <li>Marble & Minerals</li>
//               <li>Real Estate Infrastructure</li>
//             </ul>
//           </div>
//           <div className="w-1/2"></div>
//         </section>

//         {/* Section 4 */}
//         <section className="h-[100vh] flex items-center justify-between px-12 bg-gray-900">
//           <div className="w-1/2"></div>
//           <div className="w-1/2 flex flex-col justify-center">
//             <h2 className="text-4xl font-bold mb-6">Our Featured Projects</h2>
//             <p className="text-lg text-gray-300 mb-4">
//               Mines and Minerals, Capital Hills, Low-Cost Housing Villas, and more —
//               redefining industries and communities.
//             </p>
//           </div>
//         </section>

//         {/* Section 5 */}
//         <section className="h-[100vh] flex items-center justify-between px-12">
//           <div className="w-1/2 flex flex-col justify-center">
//             <h2 className="text-4xl font-bold mb-6">Why Our Clients Choose Us</h2>
//             <ul className="space-y-3 text-lg text-gray-300">
//               <li>Fast turnaround & 24/7 global support</li>
//               <li>Fully integrated multi-disciplinary teams</li>
//               <li>Offices in London & Karachi</li>
//             </ul>
//           </div>
//           <div className="w-1/2"></div>
//         </section>

//         {/* Footer */}
//         <footer className="bg-black py-10 px-6 text-center text-sm text-gray-400">
//           <p>© 2024 Rolling Stones Ltd | All Rights Reserved</p>
//           <p>Office No. 102, Siddiq Trade Center, Gulberg II, Lahore, Pakistan</p>
//           <p>+92 (300) 831844 | info@globalhub.pk</p>
//         </footer>
//       </Suspense>
//     </main>
//   );
// }

// export default App;

import { Suspense, useRef, useEffect, createContext, useContext } from "react";
import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
import SceneEarth from "./SceneEarth";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Create context to share scroll progress with SceneEarth
const ScrollContext = createContext(0);

function App() {
  const mainRef = useRef(null);
  const sceneRef = useRef(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        // pin: true,
        // markers: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress; // Update scroll progress (0 to 1)
        },
      },
    });
    tl.to(sceneRef.current, {
      x: "-50vw",
      ease: "none",
      y: "100vh",
    });
    tl.to(sceneRef.current, {
      x: "0vw",
      ease: "none",
      y: "200vh",
    });
    tl.to(sceneRef.current, {
      x: "-50vw",
      ease: "none",
      y: "300vh",
    });
    tl.to(sceneRef.current, {
      x: "-10vw",
      ease: "none",
      y: "415vh",
    });
  }, []);

  return (
    <ScrollContext.Provider value={scrollProgress}>
      <main ref={mainRef} className="overflow-x-hidden bg-black text-white">
        <Suspense
          fallback={
            <div className="fixed inset-0 grid place-items-center bg-black text-white">
              Loading...
            </div>
          }
        >
          {/* Section 1 */}
          <section className="h-[100vh] flex items-center justify-between px-12">
            <div className="w-1/2 flex flex-col justify-center">
              <h1 className="text-5xl font-bold mb-6">
                Empowering Global Enterprises
              </h1>
              <p className="text-lg text-gray-300 mb-6">
                From Marble to Marketing — Your Partner in Global Trade, Digital
                Innovation, and Real Estate Growth.
              </p>
              <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg w-fit">
                Start Your Journey
              </button>
            </div>
            <div className="w-1/2 h-screen " ref={sceneRef}>
              <Canvas>
                <SceneEarthWithRotation />
              </Canvas>
            </div>
          </section>

          {/* Sections 2-5 */}
          {/* ... your existing sections unchanged ... */}

          <section className="h-[100vh] flex items-center justify-between px-12 bg-gray-900">
            <div className="w-1/2"></div>
            <div className="w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-6">
                Over 10 Years of Cross-Sector Experience
              </h2>
              <p className="text-lg text-gray-300">
                Our team blends expertise in technology, trade, logistics, and
                design to deliver innovative solutions worldwide.
              </p>
            </div>
          </section>

          <section className="h-[100vh] flex items-center justify-between px-12">
            <div className="w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-6">Explore Our Solutions</h2>
              <ul className="space-y-3 text-lg text-gray-300">
                <li>Export & Trade Tech</li>
                <li>Digital Marketing & Software</li>
                <li>Marble & Minerals</li>
                <li>Real Estate Infrastructure</li>
              </ul>
            </div>
            <div className="w-1/2"></div>
          </section>

          <section className="h-[100vh] flex items-center justify-between px-12 bg-gray-900">
            <div className="w-1/2"></div>
            <div className="w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-6">Our Featured Projects</h2>
              <p className="text-lg text-gray-300 mb-4">
                Mines and Minerals, Capital Hills, Low-Cost Housing Villas, and
                more — redefining industries and communities.
              </p>
            </div>
          </section>

          <section className="h-[100vh] flex items-center justify-between px-12">
            <div className="w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-6">Why Our Clients Choose Us</h2>
              <ul className="space-y-3 text-lg text-gray-300">
                <li>Fast turnaround & 24/7 global support</li>
                <li>Fully integrated multi-disciplinary teams</li>
                <li>Offices in London & Karachi</li>
              </ul>
            </div>
            <div className="w-1/2"></div>
          </section>

          {/* Footer */}
          <footer className="bg-black py-10 px-6 text-center text-sm text-gray-400">
            <p>© 2024 Rolling Stones Ltd | All Rights Reserved</p>
            <p>Office No. 102, Siddiq Trade Center, Gulberg II, Lahore, Pakistan</p>
            <p>+92 (300) 831844 | info@globalhub.pk</p>
          </footer>
        </Suspense>
      </main>
    </ScrollContext.Provider>
  );
}

// New component to wrap SceneEarth and add scroll-based rotation
function SceneEarthWithRotation() {
  const scrollProgress = useContext(ScrollContext);
  const earthRef = useRef();

  useFrame(() => {
    if (earthRef.current) {
      // Rotate full 360 deg as scroll goes 0 to 1
      earthRef.current.rotation.y = scrollProgress.current * Math.PI * 3;
    }
  });

  return <SceneEarth ref={earthRef} />;
}

export default App;

