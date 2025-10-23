import * as React from 'react';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
// import { makeStyles } from '@mui/styles';
import { Typography } from '@mui/material';
// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from 'ckeditor5-build-classic-mathtype';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

// const useStyles = makeStyles(() => ({
//   backgroundPost: {
//     height: 120,
//     width: 120,
//     '&:hover': {
//       cursor: 'pointer'
//     },
//     borderRadius: 15
//   }
// }));

export default function CustomizedDialogs({
  open,
  handleClose,
  handleCreatePost
}) {
  // const classes = useStyles();
  const [ckData, setCkData] = React.useState('');

  const handlePostQA = () => {
    let data = {
      textInputCreatePost: ckData
    };
    handleCreatePost(data);
    setCkData('');
    handleClose();
  };
  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            m: 0,
            p: 1
          }}
        >
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              left: 8,
              //   top: 8,
              height: 38,
              width: 38,
              backgroundColor: '#E4E6EB'
            }}
          >
            <i className="far fa-angle-left"></i>
          </IconButton>
          <Typography variant="h6">Đặt câu hỏi</Typography>
        </DialogTitle>
        <DialogContent dividers style={{ height: 500, overflowX: 'hidden' }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography variant="h6">
                Đặt câu hỏi cho bạn bè và người thân cùng giải đáp ở bên dưới
                nhé!
              </Typography>
            </Grid>
            <Grid item xs={12}>
              {/* <CKEditor
                editor={ClassicEditor}
                config={{
                  toolbar: {
                    shouldNotGroupWhenFull: true,
                    items: [
                      'heading',
                      'fontsize',
                      'alignment',
                      'fontColor',
                      'fontBackgroundColor',
                      'outdent',
                      'indent',
                      '|',
                      'bold',
                      'italic',
                      'link',
                      'bulletedList',
                      'numberedList',
                      'imageUpload',
                      'mediaEmbed',
                      'insertTable',
                      'blockQuote',
                      'undo',
                      'redo',
                      '|',
                      'MathType',
                      'ChemType'
                    ]
                  },
                  placeholder: 'Nhập câu hỏi...'
                }}
                data={ckData}
                onReady={editor => {
                  editor?.editing?.view?.change(writer => {
                    writer.setStyle(
                      'min-height',
                      '200px',
                      editor?.editing?.view?.document?.getRoot()
                    );
                  });
                }}
                onInit={editor => {
                  editor?.editing?.view?.change(writer => {
                    writer.setStyle(
                      'min-height',
                      '200px',
                      editor?.editing?.view?.document?.getRoot()
                    );
                  });
                }}
                onBlur={(event, editor) => {
                  const data = editor.getData();
                  setCkData(data);
                }}
              /> */}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" autoFocus onClick={handlePostQA}>
            Đăng
          </Button>
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
