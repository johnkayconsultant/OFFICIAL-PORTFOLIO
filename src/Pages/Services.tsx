import { Code2, MonitorSmartphone, ShoppingCart, LayoutTemplate, Wrench, UserRound } from "lucide-react";


    const services = [
  {
    icon: Code2,
    title: "Website Development",
    description:
      "Modern websites built around your business goals and needs.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Web Design",
    description:
      "Websites that work smoothly on mobile, tablet, and desktop.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Websites",
    description:
      "Online stores with organized product displays and intuitive navigation.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    description:
      "Focused pages that showcase your offer and encourage action.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Website updates, layout fixes, and responsive improvements.",
  },
  {
    icon: UserRound,
    title: "Portfolio Websites",
    description:
      "Professional websites to showcase your skills and projects.",
  },
];

const Services = () => {
  return (   
        <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-10 lg:px-20">
          <div className="py-16">
            <p className="font-semibold text-blue-600 text-center text-2xl">
            MY SERVICES
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            What I Can Do for You
          </h1>

          <p className="mt-5 max-w-2xl text-gray-600">
            I build modern, responsive, and user-friendly
            websites that help individuals and businesses
            establish a strong online presence.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <Icon className="h-10 w-10 text-blue-600" />

                  <h2 className="mt-5 text-xl font-bold">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-gray-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
          </div>
        </section>
  );
};

export default Services;


// services.map() loops through your array of services.
// service represents one service at a time.
// service.icon gets the icon for that service.
// key={service.title} helps React identify each item when rendering the list.
// {service.title} displays the service name.
// {service.description} displays the description.