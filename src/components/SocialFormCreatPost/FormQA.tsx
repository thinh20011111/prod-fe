import React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from 'ckeditor5-build-classic-mathtype';
import { makeStyles } from '@mui/styles';
import { Theme, Typography } from '@mui/material';

const useStyles = makeStyles((theme: Theme) => ({
  wrapQA: {
    borderRadius: 10,
    border: '1px solid rgba(0,0,0,0.2)',
    padding: '5px 10px 12px 10px',
    margin: '10px 0px'
  },
  topWrapVote: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  buttonVote: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    backgroundColor: '#e5e5e5',

    '&:hover': {
      backgroundColor: '#D5D5D5',
      cursor: 'pointer'
    },

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapFormOption: {
    padding: '5px 10px 5px 5px',
    margin: '0px 0px 10px 0px'
  }
}));

const FormQA = ({ handleClose, formik }) => {
  const classes = useStyles();
  const [ckData, setCkData] = React.useState('');

  return (
    <div className={classes.wrapQA}>
      <div className={classes.topWrapVote}>
        <Typography variant="h6">Hỏi đáp</Typography>
        <div
          onClick={() => {
            handleClose();
          }}
          className={classes.buttonVote}
        >
          <i className="far fa-times"></i>
        </div>
      </div>
      <div className={classes.wrapFormOption}>
        <CKEditor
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
            formik.setFieldValue('textInputCreatePost', data);
          }}
        />
      </div>
    </div>
  );
};

export default FormQA;
