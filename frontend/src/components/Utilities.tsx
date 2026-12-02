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
            <div className="flex items-center gap-2">
                <Link to="/">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2xl font-bold">
                      Utilities
                </h1>
            </div>
            <div className="grid grid-cols-3 gap-3 p-3">
                     {grid_items.map(([name, Icon]) => (
                          <Link key={name} to={`/utilities/${name.toLowerCase()}`}    
                                className="flex flex-col items-center justify-center gap-2 p-3 utility-card"
                            >
                             <Icon size={30} className="text-[#83eda6]"/>
                             <span className="font-medium">{name}</span>
                          </Link>
                     ))}
                    <Link to="/utilities/grades"
                        className="flex flex-col items-center justify-center gap-2 p-3 utility-card">
                        <GraduationCap size={30} className="text-[#83eda6]"/>
                        <span className="font-medium">Grades / GPA</span>
                    </Link>
               
                    <Link to="/utilities/dates"
                        className="flex flex-col items-center justify-center gap-2 p-3 utility-card">
                        <CalendarDays size={30} className="text-[#83eda6]"/>
                        <span className="font-medium">Dates</span>
                    </Link>
               
                    <Link to="/utilities/statistics"
                        className="flex flex-col items-center justify-center gap-2 p-3 utility-card">
                        <ChartNoAxesColumn size={30} className="text-[#83eda6]"/>
                        <span className="font-medium">Statistics</span>
                    </Link>
           
            </div>

        </>
    );

}

export default Utilities;
