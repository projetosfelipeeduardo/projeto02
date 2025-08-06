import React, { useState, useEffect, useRef, useContext } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { green } from "@material-ui/core/colors";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import CircularProgress from "@material-ui/core/CircularProgress";
import { i18n } from "../../translate/i18n";
import api from "../../services/api";
import toastError from "../../errors/toastError";
import { AuthContext } from "../../context/Auth/AuthContext";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  FormControlLabel,
  Switch
} from "@mui/material";

const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    flexWrap: "wrap"
  },
  textField: {
    marginRight: theme.spacing(1),
    flex: 1
  },

  btnWrapper: {
    position: "relative"
  },

  buttonProgress: {
    color: green[500],
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -12,
    marginLeft: -12
  }
}));

const selectFieldStyles = {
  ".MuiOutlinedInput-notchedOutline": {
    borderColor: "#909090"
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#000000",
    borderWidth: "thin"
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#0000FF",
    borderWidth: "thin"
  }
};

const FlowBuilderAddTagModal = ({ open, onSave, onUpdate, data, close }) => {
  const classes = useStyles();
  const isMounted = useRef(true);
  const { user } = useContext(AuthContext);

  const [activeModal, setActiveModal] = useState(false);
  const [selectedTag, setSelectedTag] = useState("");
  const [syncWithWhatsapp, setSyncWithWhatsapp] = useState(false);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const [labels, setLabels] = useState({
    title: "Adicionar etiqueta ao fluxo",
    btn: "Adicionar"
  });

  useEffect(() => {
    if (open === "edit") {
      setLabels({
        title: "Editar etiqueta",
        btn: "Salvar"
      });
      setSelectedTag(data.data.tagId || "");
      setSyncWithWhatsapp(data.data.syncWithWhatsapp || false);
      setActiveModal(true);
    } else if (open === "create") {
      setLabels({
        title: "Adicionar etiqueta ao fluxo",
        btn: "Adicionar"
      });
      setSelectedTag("");
      setSyncWithWhatsapp(false);
      setActiveModal(true);
    } else {
      setActiveModal(false);
    }
  }, [open, data]);

  useEffect(() => {
    const fetchTags = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/tags");
        setTags(data);
      } catch (err) {
        toastError(err);
      }
      setLoading(false);
    };
    fetchTags();

    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleClose = () => {
    close(null);
    setActiveModal(false);
  };

  const handleSave = async () => {
    // Find the selected tag object to include more details
    const tagDetails = tags.find(tag => tag.id === selectedTag) || {};
    
    if (open === "edit") {
      handleClose();
      onUpdate({
        ...data,
        data: {
          tagId: selectedTag,
          tagName: tagDetails.name || "",
          tagColor: tagDetails.color || "#000000",
          syncWithWhatsapp
        }
      });
    } else if (open === "create") {
      handleClose();
      onSave({
        tagId: selectedTag,
        tagName: tagDetails.name || "",
        tagColor: tagDetails.color || "#000000",
        syncWithWhatsapp
      });
    }
  };

  return (
    <div className={classes.root}>
      <Dialog
        open={activeModal}
        onClose={handleClose}
        fullWidth="md"
        scroll="paper"
      >
        <DialogTitle id="form-dialog-title">{labels.title}</DialogTitle>
        <DialogContent>
          <Stack
            spacing={2}
            style={{ marginTop: "10px" }}
          >
            <FormControl fullWidth>
              <InputLabel sx={selectFieldStyles} id="tag-select-label">
                Etiqueta
              </InputLabel>
              <Select
                labelId="tag-select-label"
                id="tag-select"
                value={selectedTag}
                label="Etiqueta"
                onChange={e => setSelectedTag(e.target.value)}
                variant="outlined"
                color="primary"
                sx={selectFieldStyles}
              >
                {tags.map(tag => (
                  <MenuItem key={tag.id} value={tag.id}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <div style={{ 
                        width: 20, 
                        height: 20, 
                        borderRadius: '50%', 
                        backgroundColor: tag.color || '#000',
                        marginRight: 10
                      }} />
                      {tag.name}
                    </div>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <FormControlLabel
              control={
                <Switch 
                  checked={syncWithWhatsapp}
                  onChange={(e) => setSyncWithWhatsapp(e.target.checked)}
                  color="primary"
                />
              }
              label="Sincronizar com WhatsApp"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary" variant="outlined">
            {i18n.t("contactModal.buttons.cancel")}
          </Button>
          <Button
            onClick={handleSave}
            color="primary"
            variant="contained"
            disabled={!selectedTag || loading}
            className={classes.btnWrapper}
          >
            {loading ? (
              <CircularProgress size={24} className={classes.buttonProgress} />
            ) : (
              labels.btn
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default FlowBuilderAddTagModal;