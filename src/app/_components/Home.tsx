"use client";

import { motion } from "motion/react";
import { Variants } from "motion";
import Image from "next/image";
import { User } from "../page";

const TextAnimation: Variants = {
  hidden: {
    y: 100,
    opacity: 0,
    filter: "blur(12px)",
  },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      type: "tween",
      ease: "easeOut",
    },
  },
};

const TextAnimationTwo: Variants = {
  offscreen: {
    x: -600,
    opacity: 0,
  },
  onscreen: {
    x: 0,
    opacity: 1,
    transition: {
      type: "tween",
      duration: 1,
    },
  },
};

const HomePage = ({ data }: { data: User }) => {
  return (
    <div
      id="home"
      className="w-full h-screen base-background bg-gradient-to-tl"
    >
      <div className="container mx-auto">
        <div className=" absolute w-full h-full md:w-[50%] overflow-hidden">
          <motion.div
            variants={TextAnimationTwo}
            className=" text-white font-black text-7xl sm:text-8xl mix-blend-overlay opacity-30"
            initial="hidden"
            animate="visible"
          >
            PROFILE <br /> WEBPAGE
          </motion.div>
        </div>
        <div className=" mix-blend-overlay opacity-80 absolute -left-[150px] sm:left-[15vw] md:left-[25vw] lg:left-[30vw] bottom-0 h-full max-h-[90vh] sm:max-h-[80vh] aspect-[2/3]">
          <Image
            className="h-full w-full"
            fill
            alt="Home Image"
            src={"/images/header_image.png"}
          />
        </div>
        <div className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center">
          <div className="flex flex-col justify-center items-center gap-6">
            <motion.div
              className="w-[50px] h-[200px] border-[5px] border-primary"
              initial={{
                y: -100,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              transition={{
                type: "tween",
                duration: 0.7,
                ease: "easeOut",
              }}
            ></motion.div>
            <motion.div
              className="text-center font-saira text-3xl tracking-[0.2em] md:text-4xl"
              variants={TextAnimation}
              initial="hidden"
              animate="visible"
            >
              {data.name.title} <br />
              <span className="text-primary">{data.name.first.toUpperCase()}</span>{" "}
              {data.name.last.toUpperCase()}
            </motion.div>
          </div>
          <div className=" flex p-4 absolute bottom-0 sm:bottom-8 gap-2 sm:gap-8 sm:right-12">
            <motion.div
              className=" flex flex-col gap-1"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.3 }}
            >
              <motion.div
                variants={TextAnimation}
                className=" text-lg text-gray-200 font-medium mb-1"
              >
                Follow Me
              </motion.div>
              <motion.div
                variants={TextAnimation}
                className=" text-base text-gray-400"
              >
                @{data.login.username}
              </motion.div>
              <motion.div
                variants={TextAnimation}
                className=" text-base text-gray-400"
              >
                {data.location.street.name}{" "}
                {data.location.street.number.toString()}, {data.location.city},{" "}
                {data.location.postcode}
              </motion.div>
            </motion.div>
            <motion.div
              className=" flex flex-col gap-1"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.3 }}
            >
              <motion.div
                variants={TextAnimation}
                className="text-lg text-gray-200 font-medium mb-1"
              >
                Get in Touch
              </motion.div>
              <motion.div
                variants={TextAnimation}
                className="text-base text-gray-400"
              >
                {data.email}
              </motion.div>
              <motion.div
                variants={TextAnimation}
                className="text-base text-gray-400"
              >
                {data.phone}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
