import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Camera, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const BeforeAfterGallery = () => {
  const galleryItems = [
    {
      id: 1,
      title: "Sink Transformation",
      description: "Kitchen sink deep cleaning and restoration",
      beforeImage: "/assets/sinkbef.jpg",
      afterImage: "/assets/sinkafter.jpg",
      category: "Kitchen"
    },
    {
      id: 2,
      title: "Oven Clean",
      description: "Before and after oven deep cleaning",
      beforeImage: "/placeholder.svg",
      afterImage: "/placeholder.svg",
      category: "Kitchen"
    },
    {
      id: 3,
      title: "Bathroom Refresh",
      description: "Complete bathroom transformation",
      beforeImage: "/placeholder.svg",
      afterImage: "/placeholder.svg",
      category: "Bathroom"
    }
  ];

  return (
    <section className="py-16 bg-cleaning-background">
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
            See the Transformation
          </h2>
          <p className="text-lg text-cleaning-text/80 mb-6">
            Real before and after results from our cleaning services
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow border-cleaning-border">
                <div className="relative">
                  {/* Before/After Images */}
                  <div className="grid grid-cols-2 gap-1 p-3">
                    <div className="relative">
                      <img
                        src={item.beforeImage}
                        alt={`Before ${item.title}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Before
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={item.afterImage}
                        alt={`After ${item.title}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                        After
                      </div>
                    </div>
                  </div>
                  
                  {/* Arrow indicator */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="bg-white rounded-full p-1.5 shadow-lg">
                      <ArrowRight className="w-3 h-3 text-cleaning-primary" />
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-sm text-cleaning-text">{item.title}</h3>
                    <span className="text-xs bg-cleaning-primary/10 text-cleaning-primary px-2 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-cleaning-text/70">{item.description}</p>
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
          <Link to="/gallery">
            <Button variant="outline" className="border-cleaning-primary text-cleaning-primary hover:bg-cleaning-primary hover:text-white">
              View Full Gallery
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery; 