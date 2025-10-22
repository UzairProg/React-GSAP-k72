import React from "react";

const ProjectCard = ({image1, image2}) => {
  return (
    <>
      {/* <div className="flex gap-2 mb-3"> */}
        <div className="lol w-1/2 h-[34vw] relative hover:rounded-[60px] group transition-all duration-300 overflow-hidden">
          <img
            src={image1}
            className="object-cover h-full w-full "
          />
          <div className="opacity-0 group-hover:opacity-100 absolute top-0 h-full w-full flex justify-center items-center transition-all ">
            <h2 className="text-white text-center text-[3vw] font-[font2] uppercase pt-1 px-2 w-fit leading-[3vw] border-3 border-white rounded-full transition-all">
              voir le projet
            </h2>
          </div>
        </div>
        <div className="lol w-1/2 h-[34vw] relative hover:rounded-[60px] group transition-all duration-300 overflow-hidden">
          <img
            src={image2}
            className="object-cover h-full w-full "
          />
          <div className="opacity-0 group-hover:opacity-100 absolute top-0 h-full w-full flex justify-center items-center transition-all ">
            <h2 className="text-white text-center text-[3vw] font-[font2] uppercase pt-1 px-2 w-fit leading-[3vw] border-3 border-white rounded-full transition-all">
              voir le projet
            </h2>
          </div>
        {/* </div> */}
      </div>
    </>
  );
};

export default ProjectCard;
