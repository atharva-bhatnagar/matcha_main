/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // Include all files in the src directory
    ],
    theme: {
      extend: {
        fontFamily: {
          poppins: ['Poppins', 'sans-serif'],
          inter:['Inter', 'sans-serif']
        },
        backgroundImage: {
          'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        },
        colors:{
          cyan:{
            grad:'#289DD4'
          },
          blue:{
            bgDark:"#06031f",
            bgLight:"#3019b2",
            royal:"#0038FF",
            royal2:"#002299"
          },
          purple:{
            mid:"#9747ff",
            light:"#c180ff",
            blue:"#7364f6",
            extralight:"#cbcafe"
          },
          black:{
            bg:"#1a1a1a",
            normal:"#000000"
          },
          white:{
            bg:"#ebecff",
            normal:"#ffffff",
            bgg:"rgb(255,255,255,50%)",
            bggg:"rgb(255,255,255,30%)",
            modal:"rgb(255,255,255,70%)",
          },
          gray:{
            bg30:"rgb(217,217,217,30%)",
            bg20:"rgb(217,217,217,20%)",
          }
        },
      },
      
      screens: {
        sm: '340px', 
        md:'600px',
        lg: '1024px',
      },
    },
    plugins: [],
  };
  