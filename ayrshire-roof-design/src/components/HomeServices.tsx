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
    <section className="py-16 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-cleaning-text mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-lg text-cleaning-text/80 mb-6">
            We help busy households keep things sparkling with flexible scheduling and attention to detail.
          </p>
          <p className="text-base text-cleaning-primary font-medium">
            "{tagline}"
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
                  <CardTitle className="text-lg font-semibold text-cleaning-text">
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
      </div>
    </section>
  );
};

export default HomeServices; 