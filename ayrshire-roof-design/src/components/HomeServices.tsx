import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, Sparkles, Bath, Microwave, Home, ArrowRight } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import { Link } from "react-router-dom";

const HomeServices = () => {
  const { tagline } = useBusiness();

  const services = [
    {
      title: "Recurring Cleans",
      description: "Regular cleaning to keep your home consistently fresh and welcoming.",
      icon: Calendar,
      features: [
        "Weekly, fortnightly, or monthly schedules",
        "Flexible timing to suit your routine",
        "Consistent quality and attention to detail"
      ]
    },
    {
      title: "Deep Cleans",
      description: "Thorough one-off cleaning for special occasions or neglected areas.",
      icon: Sparkles,
      features: [
        "Comprehensive room-by-room cleaning",
        "Hard-to-reach areas and detailed attention",
        "Perfect for spring cleaning or moving"
      ]
    },
    {
      title: "Bathroom-Only Cleans",
      description: "Focused cleaning service for bathrooms and wet rooms.",
      icon: Bath,
      features: [
        "Deep cleaning of all bathroom surfaces",
        "Sanitization of high-touch areas",
        "Grout and tile cleaning"
      ]
    },
    {
      title: "Oven & Kitchen Cleans",
      description: "Specialized cleaning for kitchen appliances and cooking areas.",
      icon: Microwave,
      features: [
        "Oven interior and exterior cleaning",
        "Microwave sanitization and deodorizing",
        "Hob and extractor fan cleaning"
      ]
    },
    {
      title: "End-of-Tenancy",
      description: "Comprehensive cleaning to ensure your deposit return.",
      icon: Home,
      features: [
        "Full property deep clean",
        "Carpet and upholstery cleaning",
        "Professional cleaning standards"
      ]
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-left max-w-3xl mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-cleaning-text mb-4 font-thicccboi">
            Take a look at our professional services
          </h2>
          <p className="text-lg text-cleaning-text/80 mb-6">
            We help busy households keep things sparkling with flexible scheduling and attention to detail.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-cleaning-border">
                <CardHeader className="pb-3">
                  <div className="mb-3">
                    <service.icon className="w-8 h-8 text-cleaning-primary" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-cleaning-text font-thicccboi">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-cleaning-text/70 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-cleaning-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-xs text-cleaning-text/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Right Image */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.3 }}
            className="absolute bottom-0 right-0 w-48 h-48 lg:w-64 lg:h-64"
          >
            <img
              src="/cleaner1.png"
              alt="Professional cleaner at work"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <Link to="/services">
            <Button className="bg-cleaning-primary hover:bg-cleaning-primary/90 text-white">
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>

        {/* House Illustration & Service Areas Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 bg-white rounded-2xl shadow-lg p-8 lg:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - House Illustration */}
            <div className="flex justify-center">
              <div className="relative w-96 h-96 lg:w-[28rem] lg:h-[28rem]">
                <img
                  src="/houseedit.png"
                  alt="House illustration showing different rooms and areas"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold text-cleaning-text mb-6 font-thicccboi">
                We cover all areas of your home or office
              </h3>
              
              <p className="text-cleaning-text/70 mb-8 leading-relaxed">
                From the smallest corners to the most challenging spaces, our professional cleaning service ensures every area of your property receives the attention it deserves.
              </p>
              
                             {/* Service Areas Checklist */}
               <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="space-y-3">
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Bathrooms</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Kitchens</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Living Rooms</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Carpets</span>
                   </div>
                 </div>
                 
                 <div className="space-y-3">
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Bedrooms</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-primary font-medium">Offices</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Businesses</span>
                   </div>
                   <div className="flex items-center space-x-3">
                     <div className="w-5 h-5 bg-cleaning-primary rounded-full flex items-center justify-center">
                       <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     </div>
                     <span className="text-cleaning-text font-medium">Windows</span>
                   </div>
                 </div>
               </div>
              
              {/* CTA Button */}
              <Button className="bg-cleaning-primary hover:bg-cleaning-primary/90 text-white px-8 py-3 text-lg">
                Get a free quote
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeServices; 