import { KeypadRow } from "./Keypad";

type SidebarProps = {
    onPress: (value: string) => void;
    scientific: boolean;
};

const rows = [
    ["sin", "cos", "tan", "√"],
    ["ln", "log", "x²", "xʸ"],
    ["π", "e"]
];

function Sidebar({ scientific, onPress }: SidebarProps) {

    if (!scientific) {
        return null;
    }

    return (
        <>
            {rows.map((row, index) => (
                <KeypadRow
                    key={index}
                    keys={row.map(value => ({
                        label: value,
                        value: value,
                        style: "calcOperation"
                    }))}
                    onPress={onPress}
                />
            ))}
        </>
    );
}

export default Sidebar;