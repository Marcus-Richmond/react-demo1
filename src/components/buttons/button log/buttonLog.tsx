import styles from "./buttonLog.module.css";
import { Button } from "@mui/material";

interface Props {
  children: string;
  onClick: () => void;
}

const ButtonLog = ({ children, onClick }: Props) => {
  return (
    <div>
      <Button className={styles.myBtn} onClick={onClick}>
        {children}
      </Button>
    </div>
  );
};

export default ButtonLog;
