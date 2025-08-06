import React, { useState, useEffect, useRef } from "react";

import * as Yup from "yup";
import { Formik, FieldArray, Form, Field } from "formik";
import { toast } from "react-toastify";

import { makeStyles } from "@material-ui/core/styles";
import { green } from "@material-ui/core/colors";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import DeleteOutlineIcon from "@material-ui/icons/DeleteOutline";
import CircularProgress from "@material-ui/core/CircularProgress";

import { i18n } from "../../translate/i18n";

import api from "../../services/api";
import toastError from "../../errors/toastError";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack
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

  extraAttr: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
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

const FlowBuilderConditionModal = ({ open, onSave, onUpdate, data, close }) => {
  const classes = useStyles();
  const isMounted = useRef(true);

  const [activeModal, setActiveModal] = useState(false);

  const [rule, setRule] = useState();
  const [textDig, setTextDig] = useState();
  const [valueCondition, setValueCondition] = useState();
  const [conditionType, setConditionType] = useState(1); // Default to EQUALS

  const [labels, setLabels] = useState({
    title: "Adicionar condição ao fluxo",
    btn: "Adicionar"
  });

  const conditionTypes = [
    { id: 1, label: "Igual a (==)", value: "equals" },
    { id: 2, label: "Maior ou igual a (>=)", value: "greaterOrEqual" },
    { id: 3, label: "Menor ou igual a (<=)", value: "lessOrEqual" },
    { id: 4, label: "Menor que (<)", value: "lessThan" },
    { id: 5, label: "Maior que (>)", value: "greaterThan" },
    { id: 6, label: "Diferente de (!=)", value: "notEquals" },
    { id: 7, label: "Contém", value: "contains" },
    { id: 8, label: "Começa com", value: "startsWith" },
    { id: 9, label: "Termina com", value: "endsWith" },
    { id: 10, label: "Se sim (booleano)", value: "isTrue" },
    { id: 11, label: "Se não (booleano)", value: "isFalse" },
    { id: 12, label: "Está vazio", value: "isEmpty" },
    { id: 13, label: "Não está vazio", value: "isNotEmpty" },
  ];

  useEffect(() => {
    if (open === "edit") {
      setLabels({
        title: "Editar condição",
        btn: "Salvar"
      });
      setTextDig(data.data.key);
      setRule(data.data.condition);
      setValueCondition(data.data.value);
      setConditionType(data.data.conditionType || 1);
      setActiveModal(true);
    } else if (open === "create") {
      setLabels({
        title: "Adicionar condição ao fluxo",
        btn: "Adicionar"
      });
      setTextDig("");
      setRule(1);
      setValueCondition("");
      setConditionType(1);
      setActiveModal(true);
    } else {
      setActiveModal(false);
    }
  }, [open, data]);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleClose = () => {
    close(null);
    setActiveModal(false);
  };

  // Check if we need to show the value field based on condition type
  const shouldShowValueField = () => {
    return ![10, 11, 12, 13].includes(Number(conditionType));
  };

  const handleSaveContact = async () => {
    // Get the condition type object
    const conditionTypeObj = conditionTypes.find(c => c.id === Number(conditionType)) || conditionTypes[0];
    
    if (open === "edit") {
      handleClose();
      onUpdate({
        ...data,
        data: { 
          key: textDig, 
          condition: rule, 
          value: valueCondition,
          conditionType: Number(conditionType),
          conditionLabel: conditionTypeObj.label,
          conditionValue: conditionTypeObj.value
        }
      });
      return;
    } else if (open === "create") {
      handleClose();
      onSave({
        key: textDig,
        condition: rule,
        value: valueCondition,
        conditionType: Number(conditionType),
        conditionLabel: conditionTypeObj.label,
        conditionValue: conditionTypeObj.value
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
        <Stack>
          <Stack
            dividers
            style={{ gap: "16px", padding: "16px" }}
          >
            <TextField
              label={"Campo da condição (Digite apenas 1 chave)"}
              name="text"
              variant="outlined"
              value={textDig}
              onChange={e => setTextDig(e.target.value)}
              className={classes.textField}
              style={{ width: "100%" }}
            />
            
            <FormControl sx={{ width: "100%" }} size="medium">
              <InputLabel sx={selectFieldStyles} id="condition-type-label">
                Tipo de condição
              </InputLabel>
              <Select
                labelId="condition-type-label"
                id="condition-type-select"
                value={conditionType}
                label="Tipo de condição"
                onChange={e => setConditionType(e.target.value)}
                variant="outlined"
                color="primary"
                sx={selectFieldStyles}
              >
                {conditionTypes.map(type => (
                  <MenuItem key={type.id} value={type.id}>{type.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
            
            {shouldShowValueField() && (
              <TextField
                label={"Valor da condição a ser analisada"}
                name="value"
                variant="outlined"
                value={valueCondition}
                onChange={e => setValueCondition(e.target.value)}
                className={classes.textField}
                style={{ width: "100%" }}
              />
            )}
            
            <Typography variant="body2" color="textSecondary" style={{ marginTop: '10px' }}>
              Esta condição avaliará o campo especificado de acordo com a regra selecionada.
              {conditionType === 10 && " Para 'Se sim', a condição será verdadeira se o campo existir e seu valor for true, 'yes', '1', 'sim', 'verdadeiro', etc."}
              {conditionType === 11 && " Para 'Se não', a condição será verdadeira se o campo existir e seu valor for false, 'no', '0', 'não', 'falso', etc."}
              {conditionType === 12 && " Para 'Está vazio', a condição será verdadeira se o campo não existir ou seu valor for vazio."}
              {conditionType === 13 && " Para 'Não está vazio', a condição será verdadeira se o campo existir e tiver algum valor."}
            </Typography>
          </Stack>
          <DialogActions>
            <Button onClick={handleClose} color="secondary" variant="outlined">
              {i18n.t("contactModal.buttons.cancel")}
            </Button>
            <Button
              type="submit"
              color="primary"
              variant="contained"
              className={classes.btnWrapper}
              onClick={() => handleSaveContact()}
              disabled={!textDig || (shouldShowValueField() && !valueCondition)}
            >
              {`${labels.btn}`}
            </Button>
          </DialogActions>
        </Stack>
      </Dialog>
    </div>
  );
};

export default FlowBuilderConditionModal;