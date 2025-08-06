import React, { memo } from "react";
import { Handle } from "react-flow-renderer";
import { makeStyles } from "@material-ui/core/styles";
import { LabelOutlined } from '@material-ui/icons';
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
    background: "#615EF0"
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
  tagDisplay: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  tagColor: {
    width: 16,
    height: 16,
    borderRadius: "50%",
  },
  syncInfo: {
    fontSize: "0.75rem",
    opacity: 0.7,
    marginTop: 5,
  }
}));

function TagNode({ data, isConnectable, selected, id }) {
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

  return (
    <div className={classes.contentNode} id="content-node">
      {/* Input handle (top) */}
      <Handle
        type="target"
        position="top"
        style={{ background: "#615EF0" }}
        onConnect={params => console.log("handle onConnect", params)}
        isConnectable={isConnectable}
      />

      <div className={classes.contentNodeHeader}>
        <div className={classes.contentNodeTitleBox}>
          <div className={classes.contentNodeIconWrapper}>
            <LabelOutlined fontSize="small" />
          </div>
          <Typography className={classes.contentNodeTitle}>
            Etiqueta
          </Typography>
        </div>
      </div>

      <div className={classes.contentNodeBody}>
        <div className={classes.tagDisplay}>
          <div 
            className={classes.tagColor}
            style={{ backgroundColor: data.tagColor || "#888888" }}
          />
          <Typography variant="body2">
            {data.tagName || "Etiqueta não selecionada"}
          </Typography>
        </div>

        {data.syncWithWhatsapp && (
          <Typography className={classes.syncInfo}>
            Sincronizar com WhatsApp: Sim
          </Typography>
        )}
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

      {/* Output handle (bottom) */}
      <Handle
        type="source"
        position="bottom"
        id="b"
        style={{ background: "#615EF0" }}
        isConnectable={isConnectable}
      />
    </div>
  );
}

export default memo(TagNode);