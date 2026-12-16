import HomeProject from "../HomeProject";
import tsp from "../../assets/projects/trajopt/tsp.png";
import traj from "../../assets/projects/trajopt/traj.gif";
import HomeProjectImage from "../HomeProjectImage";

export default function TrajOpt() {
  return (
    <HomeProject
      title="Multicopter Trajectory Optimization"
      role={"November 2026"}
      bullets={[
        "Developed a brute-force traveling salesman problem solver for waypoint order selection using a simplified cost function",
        "Performed multirotor UAV trajectory optimization utilizing nonlinear optimizers with physics-derived rigid body and motor/battery constraints",
        "Reduced waypoint traversal time from minutes to tens of seconds, a 10x decrease, while maintaining trajectory precision",
        "Integrates a concise CLI off-drone trajectory optimization framework with a ROS2 on-drone trajectory following framework",
      ]}
      links={[
        {
          name: "GitHub",
          href: "https://github.com/12Jeef/trajopt/tree/main/multicopter",
        },
      ]}
      stats={[
        { amount: "1mo", description: "dev time" },
        { amount: "10x", description: "traversal speed" },
      ]}
    >
      <div className="w-full max-w-full flex flex-row gap-2">
        <HomeProjectImage
          src={tsp}
          className="w-0 flex-1"
          description="Traveling salesman solution through a set of 7 waypoints, utilizing simple constant-speed cost"
        />
        <HomeProjectImage
          src={traj}
          className="w-0 flex-[1.025]"
          description="Full physics-constrained time-minimized trajectory generated via nonlinear optimization"
        />
      </div>
    </HomeProject>
  );
}
