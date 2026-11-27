import  Diagram  from "./Diagram"
import DotGrid from "./DotGrid"

type Props = {
  activeStep:number,
}

const RightPanel = ({activeStep}:{activeStep:number}) => {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      <DotGrid/>
        <div className="h-full relative z-10 flex items-center justify-center">
        <Diagram activeStep={activeStep}/>
        </div>

    </div>
  )
}

export default RightPanel