import React, { memo } from "react";
import { Handle } from "react-flow-renderer";
import { makeStyles } from "@material-ui/core/styles";
import { CompareArrows } from '@material-ui/icons';
import Typography from "@material-ui/core/Typography";
import { useNodeStorage } from "../../../stores/useNodeStorage";

const useStyles = makeStyles(theme => ({
  contentNode: {
    position: "relative",
    background: "#2b2b2b",
    width: "100%",
    height: "100%",
    borderRadius: 8,
    color: "rgba(255, 255, 255, 0.9)",
    border: "none",
    padding: "8px 0px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0px 2px 4px rgb(0 0 0 / 30%)",
    "&:hover": {
      boxShadow: "0px 4px 8px rgb(0 0 0 / 50%)"
    }
  },
  contentNodeHeader: {
    position: "relative",
    padding: "0 12px",
    width: "100%"
  },
  contentNodeTitleBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "2px 0"
  },
  contentNodeIconWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 26,
    height: 26,
    borderRadius: "50%",
    background: "#F7953B"
  },
  contentNodeTitle: {
    display: "flex",
    gap: 4,
    color: "#fff",
    fontFamily: "Roboto, sans-serif",
    fontWeight: 500,
    fontSize: "0.875rem",
    lineHeight: 1.57
  },
  contentNodeBody: {
    width: "100%",
    padding: "12px 12px 8px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    color: "#E0E0E0"
  },
  conditionRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "6px 10px",
    borderRadius: 4,
  },
  conditionKey: {
    fontWeight: "bold",
    color: "#FFD700",
  },
  conditionOperator: {
    color: "#FF6B6B",
  },
  conditionValue: {
    color: "#6BCB77",
  },
  outputs: {
    display: "flex",
    width: "100%",
    justifyContent: "space-around",
    marginTop: 10,
    marginBottom: 15,
  },
  outputOption: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "4px 8px",
    borderRadius: 4,
    fontSize: "0.75rem",
  },
  trueOption: {
    backgroundColor: "rgba(0, 255, 0, 0.1)",
    border: "1px solid rgba(0, 255, 0, 0.3)",
  },
  falseOption: {
    backgroundColor: "rgba(255, 0, 0, 0.1)",
    border: "1px solid rgba(255, 0, 0, 0.3)",
  }
}));

function ConditionNode({ data, isConnectable, selected, id }) {
  const classes = useStyles();
  const { setNodesStorage, setAct } = useNodeStorage();

  const handleDelete = id => {
    setNodesStorage(id);
    setAct("delete");
  };

  const handleDuplicate = id => {
    setNodesStorage(id);
    setAct("duplicate");
  };

  // Get readable condition
  const getReadableCondition = () => {
    const conditionType = data.conditionType || 1;
    
    // Special cases that don't need values
    if (conditionType === 10) return "é verdadeiro";
    if (conditionType === 11) return "é falso";
    if (conditionType === 12) return "está vazio";
    if (conditionType === 13) return "não está vazio";
    
    // Default cases with operator and value
    const operator = data.conditionLabel?.split(" ")[0] || "igual a";
    return `${operator} ${data.value || ""}`;
  };

  return (
    <div className={classes.contentNode} id="content-node">
      {/* Input handle (top) */}
      <Handle
        type="target"
        position="top"
        style={{ background: "#F7953B" }}
        onConnect={params => console.log("handle onConnect", params)}
        isConnectable={isConnectable}
      />

      <div className={classes.contentNodeHeader}>
        <div className={classes.contentNodeTitleBox}>
          <div className={classes.contentNodeIconWrapper}>
            <CompareArrows fontSize="small" />
          </div>
          <Typography className={classes.contentNodeTitle}>
            Condição
          </Typography>
        </div>
      </div>

      <div className={classes.contentNodeBody}>
        <div className={classes.conditionRow}>
          <span className={classes.conditionKey}>{data.key || "variável"}</span>
          <span className={classes.conditionOperator}>{getReadableCondition()}</span>
        </div>
      </div>
      
      <div className={classes.outputs}>
        <div className={`${classes.outputOption} ${classes.trueOption}`}>
          Verdadeiro
        </div>
        <div className={`${classes.outputOption} ${classes.falseOption}`}>
          Falso
        </div>
      </div>

      {/* Context menu */}
      {selected && (
        <div
          className="nodrag node-context-menu"
          style={{
            position: "absolute",
            right: -138,
            top: 0,
            background: "#2A2A2A",
            padding: "2px",
            borderRadius: "4px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.2)",
            zIndex: 1000,
            cursor: "pointer"
          }}
        >
          <div
            onClick={() => handleDelete(id)}
            style={{
              padding: "4px 8px",
              fontSize: "12px",
              color: "#EC5858",
              borderBottom: "1px solid #3D3D3D",
              fontWeight: 500
            }}
          >
            EXCLUIR
          </div>
          <div
            onClick={() => handleDuplicate(id)}
            style={{
              padding: "4px 8px",
              fontSize: "12px",
              color: "#fff",
              fontWeight: 500
            }}
          >
            DUPLICAR
          </div>
        </div>
      )}

      {/* Output handles (bottom) - Two outputs for true/false paths */}
      <Handle
        type="source"
        position="bottom"
        id="true"
        style={{ background: "#4CAF50", left: "30%" }}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position="bottom"
        id="false"
        style={{ background: "#F44336", left: "70%" }}
        isConnectable={isConnectable}
      />
    </div>
  );
}

export default memo(ConditionNode);