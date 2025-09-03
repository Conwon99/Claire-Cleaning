
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, MessageCircle, CheckCircle, Clock, Leaf } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import { trackCTA } from "@/lib/analytics";
import { Link } from "react-router-dom";
import HomeServices from "./HomeServices";

const Hero = () => {
  const { phone, facebookUrl } = useBusiness();

  const handlePhoneClick = () => {
    trackCTA('phone', 'hero');
    window.open(`tel:${phone}`, '_self');
  };

  const handleFacebookClick = () => {
    trackCTA('messenger', 'hero');
    window.open(facebookUrl, '_blank');
  };

  return (
    <>
      <section 
        className="relative min-h-screen flex items-center justify-start"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/BG5.jpeg)' }}
        ></div>
        

        
        <div className="container mx-auto max-w-7xl px-4 py-8 relative z-10 mt-20">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.7 }}
              className="text-3xl md:text-4xl lg:text-5xl font-thicccboi font-bold !text-black mb-4 leading-tight"
            >
              Domestic cleaning in Ayr that keeps your home{" "}
              <span className="text-[#527e7f] font-bold">fresh and welcoming</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, amount: 0.7 }}
              className="text-base md:text-lg !text-black mb-6 font-inter max-w-xl"
            >
              Weekly, fortnightly, monthly and one-off cleans — bathrooms, kitchens, ovens and more.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true, amount: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button 
                onClick={handlePhoneClick}
                className="bg-[#527e7f] hover:bg-[#527e7f]/90 text-white font-inter font-medium text-base px-6 py-4 rounded-lg shadow-lg"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call {phone}
              </Button>
              <Button 
                variant="outline"
                onClick={handleFacebookClick}
                className="border-[#527e7f] text-[#527e7f] hover:bg-[#527e7f] hover:text-white font-inter font-medium text-base px-6 py-4 rounded-lg"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message on Facebook
              </Button>
            </motion.div>




          </div>
        </div>
      </section>

      {/* Claire's TikTok Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
            className="grid lg:grid-cols-2 gap-4 items-center justify-items-center"
          >
            {/* Left Column - Existing Content */}
            <div className="text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start space-y-6">
                {/* Circular Image */}
                <div className="relative">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#527e7f] shadow-lg">
                    <img
                      src="/assets/claire.jpeg"
                      alt="Claire - Ayrshire Domestic Cleaning"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="max-w-2xl">
                  <h3 className="text-2xl md:text-3xl font-bold text-cleaning-text mb-3 font-thicccboi">
                    Meet Claire
                  </h3>
                  <p className="text-lg text-cleaning-text/80 mb-6 font-inter">
                    Your local cleaning expert in Ayr, Scotland. Follow my cleaning journey and get tips on TikTok!
                  </p>
                  
                  {/* TikTok Button */}
                  <Button
                    onClick={() => window.open('https://www.tiktok.com/@claire', '_blank')}
                    className="bg-black hover:bg-gray-800 text-white font-inter font-medium px-8 py-3 rounded-lg shadow-lg flex items-center gap-2 mx-auto lg:mx-0"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.64V1h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                    Follow on TikTok
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - TikTok Video in Phone Frame */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Phone Frame */}
                <div className="relative w-64 h-96 lg:w-72 lg:h-[28rem] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                  {/* Phone Screen */}
                  <div className="w-full h-full bg-black rounded-[2.5rem] p-2 overflow-hidden">
                    {/* Video Container */}
                    <div className="w-full h-full rounded-[2.2rem] overflow-hidden">
                      <video
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                      >
                        <source src="/tiktok.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                  
                  {/* Home Button/Notch */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-700 rounded-full"></div>
                  
                  {/* Camera */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-700 rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <HomeServices />
    </>
  );
};

export default Hero;










