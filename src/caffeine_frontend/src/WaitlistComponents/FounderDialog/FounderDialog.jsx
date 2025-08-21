import React from 'react'
import './founderDialog.css'

const FounderDialog = () => {
    const testimonials = [
        {
          quote: "Matcha helped us connect with highly specialized developers who understood our vision and tech stack from day one. It's a no-brainer for early-stage teams.",
          author: "Ronak Shah",
          title: "Co-Founder",
          company: "Rhino Spider",
          img:'ronak.jpeg'
        },
        {
          quote: "We found our front-end and smart contract experts through Matcha in less than a week. The platform saved us time, stress, and delivered real talent.",
          author: "Sam Drissi",
          title: "Founder",
          company: "BIP Quantum",
          img:'samdrissi.jpeg'
        },
        {
          quote: "As a solo founder, it's tough to find people who really get what you're building. Matcha matched me with builders and AI experts who brought my product to life.",
          author: "Lucía Izquierdo Sánchez",
          title: "Founder",
          company: "Tayet",
          img:'lucia.jpeg'

        },
        {
          quote: "We were scaling Ammag Technologies and needed quick, reliable support for our blockchain integration. Matcha delivered exactly what we needed, fast.",
          author: "Shehar Yar",
          title: "Co-Founder",
          company: "Ammag Technologies",
          img:'sheharyar.jpeg'

        }
      ];
      const testimonials2 = [
        {
          quote: '“When you’re building something new, who you work with matters as much as what you’re building. Matcha makes it easier to find people who share your ambition. ”',
          author: "Javier Ferrer",
          title: "Matcha Founding Team",
          company: "Rhino Spider",
          img:'javier_tm1.jpeg'
        },
        {
          quote: '“Early teams don’t have time for long hiring cycles. This is why we built Matcha, to make finding the right people faster, simpler, and more aligned with how teams actually work.”',
          author: "Rhiannon Thomas",
          title: "Matcha Founding Team",
          company: "BIP Quantum",
          img:'rhiannon_tm3.jpeg'
        },
        {
          quote: '“We built Matcha using advanced AI tools to help founders connect with the right talent at the right time. It’s the kind of matching I always wanted when hiring.”',
          author: "Ritvick Paliwal",
          title: "Matcha Founding Team",
          company: "Tayet",
          img:'ritvick_tm2.jpeg'

        },
        {
          quote: '“The best teams I’ve worked on didn’t need much explaining, everyone just clicked. That’s what we’re designing for with Matcha, for fast alignment, strong teams and zero friction.”',
          author: "Atharav Bhatnagar",
          title: "Matcha Founding Team",
          company: "Ammag Technologies",
          img:'atharav_tm4.jpeg'

        }
      ];
  return (
    <section className="w-founderdialog">
        <div className="wfd-subsec">
          <div className="wfd-ss-datacont">
            <h2 className="wfd-ss-dc-title">What Our Founders Say</h2>
            <p className="wfd-ss-dc-text">
            Matcha is designed to help startups and companies connect with exceptional talent in emerging tech.
            </p>
          </div>

          <div className="wfd-ss-cardcont">
            {testimonials2.map((testimonial, index) => (
              <div className="wfd-ss-card">
                <p className="wfd-ss-cardtext">
                    {`"${testimonial.quote}"`}
                </p>
                <div className="wfd-ss-card-imgcont">
                    <img src={testimonial.img} alt="founder" className="wfd-ss-card-img" />
                    <div className="wfd-ss-card-ic-textcont">
                        <p className="wfd-ss-card-ic-name">
                            {testimonial.author}
                        </p>
                        <p className="wfd-ss-card-ic-pos">
                            {/* {`${testimonial.title} at ${testimonial.company}`} */}
                            {testimonial.title}
                        </p>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}


export default FounderDialog