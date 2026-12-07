import Footer from "@/components/Footer";
import Header from "@/components/Header";
import aboutHeroImg from "@/assets/about-hero.jpg";
import { ArrowRight, ChevronRight } from "lucide-react";
import product1 from "@/assets/alms1.jpeg";
import product2 from "@/assets/ocls.webp";
import product3 from "@/assets/K2 -2.jpeg";
import product4 from "@/assets/weighting4.webp";
import product5 from "@/assets/corn-force-measuring-system.webp";
import product6 from "@/assets/Home_slider2.png";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    num: "01",
    title: "ALMS(Asymmetric Load Measuring System)",
    category: "Railway Safety and Efficiency",
    image: product1,
    link:'/product/asymmetric-load-measuring-system'
  },
  {
    num: "02",
    title: "OCLS(overload Control system)",
    category: "Accurate Weight Data in Real-Time ",
    image: product2,
    link:'/product/overload-Control-System-product'
  },
  {
    num: "03",
    title: "K2 (KIMAX2 AIR)",
    category: "Efficient Pressure sensors and a Digital Display",
    image: product3,
    link:'/product/truck-onboard-scale-system'
  },
  // {
  //   num: "04",
  //   title: "Portable Weighing System",
  //   category: "Weighing",
  //   image: product4,
  //   link:'/product/portable-weighing-system'
  // },
  {
    num: "05",
    title: "Corner Force Measurement System",
    category: "CORN",
    image: product5,
    link:'/product/corner-force-measurement-system'
  },
  {
    num: "06",
    title: "AXLIUM",
    category: "AXLIUM",
    image: product6,
    link:'/product/axlium'
  },
];

const Product = () => {
  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section className="relative h-[420px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHeroImg}
            alt="Industrial factory"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
          <div className="absolute inset-0 dot-pattern opacity-30" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-6 pb-2">
          <div data-aos="fade-up">
            <h1 className="text-5xl font-extrabold text-primary-foreground md:text-6xl">
              Products
            </h1>
            <div className="my-4 flex items-center gap-2 text-sm text-primary-foreground/60">
              <Link to={"/"}>Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-[#009999]">Products</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section>
        <Tabs
          defaultValue="all-product"
          className="max-w-screen-xl mx-auto py-24 "
        >
          <TabsList className="flex justify-center gap-3 items-center my-5 bg-transparent">
            <TabsTrigger value="all-product" className="data-[state=active]:bg-[#009999] data-[state=active]:text-white">All Product</TabsTrigger>
            {/* <TabsTrigger value="analytics" className="data-[state=active]:bg-[#009999] data-[state=active]:text-white">Our Process</TabsTrigger> */}
          </TabsList>

          <TabsContent value="all-product">
            <div className=" grid md:grid-cols-2 grid-cols-1 gap-5 px-3">
              {projects.map((p,index) => (
                <div key={index} className="group relative h-[500px]  overflow-hidden rounded-3xl cursor-pointer">
                  <Link to={p.link}>
                    <img
                      src={p.image}
                      alt={p.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="rounded-full bg-[#009999] px-3 py-1 text-xs font-semibold text-[#fff]">
                          {p.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-primary-foreground">
                        {p.title}
                      </h3>
                      {/* <p className="mt-1 text-primary-foreground/80">
                        {p.title}
                      </p> */}
                      <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#009999] text-[#fff] transition-transform group-hover:scale-110">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
      <Footer />
    </div>
  );
};

export default Product;
