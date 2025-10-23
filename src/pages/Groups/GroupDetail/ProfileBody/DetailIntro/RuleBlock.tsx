import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import { AccordionSummary, Typography, Theme } from '@mui/material';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { makeStyles } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { getRuleGroupReq } from 'src/store/action/socialGroupAction';
import { id } from 'date-fns/locale';

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontWeight: '500 !important',
    fontSize: '15px !important'
  },
  description: {
    // color: '#65676B',
    fontSize: '15px !important'
  }
}));

const Accordion = styled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  '&:not(:last-child)': {
    borderBottom: 0
  },
  '&:before': {
    display: 'none'
  }
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: 10,
  paddingTop: 0,
  marginLeft: 30
}));

export default function CustomizedAccordions() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const theme = useTheme();
  const [listExpand, setListExpand] = React.useState<any>([]);
  const groupRules = useSelector((state: any) => state.groupReducer.ruleGroups);
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const listRules = groupRules;

  const handleChange = index => {
    setListExpand(prev => [
      ...prev.slice(0, index),
      !prev[index],
      ...prev.slice(index + 1)
    ]);
  };

  React.useEffect(() => {
    if (listRules && listRules.length) {
      let listValue = listRules?.map((el: any) => true);
      setListExpand(listValue);
    }
  }, [JSON.stringify(listRules)]);

  React.useEffect(() => {
    if (groupSelected?.id) {
      dispatch(getRuleGroupReq(groupSelected.id));
    }
  }, [groupSelected?.id]);

  return (
    <div>
      {listRules && listRules.length && listExpand.length ? (
        listRules?.map((el: any, index) => (
          <Accordion
            key={index}
            expanded={listExpand[index]}
            onChange={() => handleChange(index)}
            style={{
              backgroundColor:
                theme.palette.mode === 'dark' ? '#242526' : '#fff'
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1d-content"
              id="panel1d-header"
            >
              <span style={{ marginRight: 15, color: '#65676B' }}>
                {index + 1}
              </span>
              <Typography
                className={classes.title}
                sx={{ wordBreak: 'break-word' }}
              >
                {el.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ marginRight: '26px' }}>
              <Typography
                className={classes.description}
                sx={{ wordBreak: 'break-word' }}
              >
                {el.description}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))
      ) : (
        <Typography style={{ marginTop: 10 }} className={classes.description}>
          Chưa thiết lập quy tắc nào
        </Typography>
      )}
    </div>
  );
}
