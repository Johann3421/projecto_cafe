import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ... si tienes otras configuraciones, déjalas aquí
  
  // Agrega tu IP de red local a los orígenes permitidos
  allowedDevOrigins: [
    "http://172.26.224.1:3000"
  ],
};

export default nextConfig;