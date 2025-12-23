import { motion } from "framer-motion"; 
import { useThemeContext } from "../../context/ThemeContext";

const Introduction = () => {
  const { mode } = useThemeContext();

  return (
    <motion.div
      className={`p-4 rounded-pill w-50 h-25 mx-auto mt-5 ${
        mode === "light" ? "bg-dark" : "bg-white"
      }`}
      initial={{ opacity: 0.10, scale: 0.5}}
      //animate={{ opacity: 1, scale: 1, x: 200, y: 200}}
     // whileHover={{opacity: 1, scale: 1}}
     whileInView={{opacity: 1, scale: 1}}
      transition={{duration: 1/*, delay: 2*/}}
    >
    </motion.div>
  );
};

export default Introduction;
