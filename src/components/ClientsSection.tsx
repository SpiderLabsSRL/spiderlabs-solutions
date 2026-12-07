import { motion } from "framer-motion";
import { Handshake } from "lucide-react";

// ============================================================
// Imágenes reales de clientes
// Carpeta: src/assets/clientes/
// Renombra tus 10 imágenes con estos nombres (o ajusta los imports)
// ============================================================
import cliente1 from "@/assets/clientes/SAVAGE.jpeg";
import cliente2 from "@/assets/clientes/FENIX.jpeg";
import cliente3 from "@/assets/clientes/HOKORI.png";
import cliente4 from "@/assets/clientes/INSTACAR.jpeg";
import cliente5 from "@/assets/clientes/LUMYRA.png";
import cliente6 from "@/assets/clientes/MEDICUS.jpg";
import cliente7 from "@/assets/clientes/MUTANT.png";
import cliente8 from "@/assets/clientes/NEOLED.png";
import cliente9 from "@/assets/clientes/PUNTOCLICK.jpeg";
import cliente10 from "@/assets/clientes/TRAXZION.png";
import cliente11 from "@/assets/clientes/ARMONIA.png";

const clients = [
  { name: "SAVAGE FITNESS CLUB", image: cliente1 },
  { name: "INMOBILIARIA FENIX", image: cliente2 },
  { name: "HOKKORI", image: cliente3 },
  { name: "INSTACAR.BO", image: cliente4 },
  { name: "FARMACIA LUMYRA", image: cliente5 },
  { name: "CLINICA MEDICUS", image: cliente6 },
  { name: "MUTANT GYM", image: cliente7 },
  { name: "NEOLED", image: cliente8 },
  { name: "PUNTO CLICK", image: cliente9 },
  { name: "TRAXZION", image: cliente10 },
  { name: "ARMONIA", image: cliente11 },
];

// Duplicamos el array para el loop infinito sin saltos
const duplicatedClients = [...clients, ...clients];

const ClientsSection = () => {
  return (
    <section
      id="clientes"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Fondo decorativo sutil */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            <Handshake className="w-4 h-4" />
            Empresas que confiaron en nosotros
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Clientes que confían en{" "}
            <span className="text-accent">SpiderLabs Systems S.R.L.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hemos trabajado junto a empresas y personas que apostaron por
            nuestras soluciones tecnológicas. Estas son algunas de ellas.
          </p>
        </motion.div>

        {/* Carrusel infinito */}
        <div className="relative">
          {/* Degradados laterales para difuminar bordes */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-20 bg-gradient-to-l from-background to-transparent" />

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                // Con 10 imágenes, 40s da una velocidad cómoda.
                // Baja el número para ir más rápido, súbelo para ir más lento.
                duration: 40,
              }}
            >
              {duplicatedClients.map((client, index) => (
                <motion.div
                  key={`${client.name}-${index}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative flex-shrink-0 w-56 h-40 rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:border-accent/40 transition-all duration-300"
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-4 grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white font-semibold text-sm">
                      {client.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mensaje inferior */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-12"
        >
          ¿Quieres ser el próximo?{" "}
          <button
            onClick={() => {
              document
                .querySelector("#contacto")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-accent font-semibold hover:underline"
          >
            Contáctanos
          </button>
        </motion.p>
      </div>
    </section>
  );
};

export default ClientsSection;