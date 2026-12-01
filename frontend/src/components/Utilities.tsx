import type { LucideIcon } from "lucide-react";
import {
    Banknote,
    Ruler,
    Square,
    Beaker,
    Weight,
    Thermometer,
    Gauge,
    CircleGauge,
    Zap,
    GraduationCap,
    CalendarDays,
    ChartNoAxesColumn
} from "lucide-react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

type GridItem = [string, LucideIcon]

function Utilities() {
    const grid_items: GridItem[] = [
    ["Currency", Banknote],
    ["Length", Ruler],
    ["Area", Square],
    ["Volume", Beaker],
    ["Weight", Weight],
    ["Temperature", Thermometer],
    ["Speed", Gauge],
    ["Pressure", CircleGauge],
    ["Power", Zap]
    ];

    return (
        <>
            <div className="flex items-center gap-2 ">
                <Link to="/">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2x1">
                      Utilities
                </h1>
            </div>
            <div className="grid grid-cols-3 gap-2 p-4">
                     {grid_items.map(([name, Icon]) => (
                          <Link key={name} to={`/utilities/${name.toLowerCase()}`}    
                                className="flex flex-col items-center justify-center gap-2 p-3"
                            >
                             <Icon size={28}/>
                             <span>{name}</span>
                          </Link>
                     ))}
                    <Link to="/utilities/grades"
                        className="flex flex-col items-center justify-center gap-2 p-3">
                        <GraduationCap size={28}/>
                        <span>Grades & GPA</span>
                    </Link>
               
                    <Link to="/utilities/dates"
                        className="flex flex-col items-center justify-center gap-2 p-3">
                        <CalendarDays size={28}/>
                        <span>Dates</span>
                    </Link>
               
                    <Link to="/utilities/statistics"
                        className="flex flex-col items-center justify-center gap-2 p-3">
                        <ChartNoAxesColumn size={28}/>
                        <span>Statistics</span>
                    </Link>
           
            </div>

        </>
    );

}

export default Utilities;
