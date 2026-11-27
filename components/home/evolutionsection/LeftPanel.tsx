import { steps } from "./evolution-data";
import Typewriter from 'typewriter-effect';
import ProgressRail from "./ProgressLine";


type Props = {
  activeStep: number;
};

const LeftPanel = ({ activeStep }: Props) => {
  const step = steps[activeStep];

  return (
    <>

<div className="flex gap-9">
  {/* <ProgressRail activeStep={activeStep} /> */}
    <div className="flex px-16 mt-70 flex-col">
      <div className="shrink-0">
  
</div>
      <div className="flex gap-4 items-center">
        <p className="text-sm text-white/50">
          {step.number}
        </p>
         <Typewriter
            key={activeStep}
            options={{
              delay: 50,
              cursor: "",
            }}
            onInit={(typewriter) => {
              typewriter
                .typeString(step.animText) 
                .start();
            }}
          />
      </div>

      <h2 className="font-cambon text-[40px] leading-[1.2] max-w-lg text-primary">
        {step.title}
      </h2>

      <p className="font-sans text-secondary text-[23px] max-w-lg">
        {step.description}
      </p>
    </div>
    </div>
    </>
  );
};

export default LeftPanel;
