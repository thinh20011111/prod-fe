import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Chip,
  FormHelperText,
  IconButton,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import DialogCategories from 'src/components/Dialog/DialogCategories';
import { notiSharePost } from 'src/store/action/socialPostAction';

const useStyles = makeStyles((theme: Theme) => ({
  boxIndustry: {
    width: '100%',
    minHeight: '120px',
    maxHeight: '200px',
    overflow: 'auto',
    padding: '28px 20px 10px',
    // background: theme.palette.background.primary,
    borderRadius: '8px',
    display: 'flex',
    position: 'relative',
    gap: '10px',
    alignItems: 'start',
    flexWrap: 'wrap',
    border: '1px solid #c4c4c4'
  },
  addCategories: {
    position: 'absolute',
    zIndex: 10,
    right: 0
  },
  textChipCategory: {
    fontSize: '12px !important',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
}));

const Categories = ({ formik, brandSelected, isLoadingSubmit }) => {
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();

  const {
    values,
    errors,
    setValues,
    handleReset,
    touched,
    setFieldValue,
    setFieldTouched
  } = formik;

  const [openCategories, setOpenCategories] = useState(false);
  const [cateSelectedInDialog, setCateSelectedInDialog] = useState<any>([]);
  const [categoriesCurrent, setCategoriesCurrent] = useState<any>([]);

  const cursor = !!categoriesCurrent?.length ? 'initial' : 'cell';
  const isBrandApproved = brandSelected?.status === 'approved';

  useEffect(() => {
    if (cateSelectedInDialog?.length) {
      const lastIdCategory =
        cateSelectedInDialog[cateSelectedInDialog?.length - 1]?.id?.toString();
      const productCategoriesId: any = values.product_categories;

      const shouldAddLastId = !productCategoriesId.includes(lastIdCategory);

      if (!shouldAddLastId) {
        dispatch(
          notiSharePost({
            code: 400,
            msg: 'Ngành hàng bạn chọn đã có. Vui lòng chọn ngành hàng khác!'
          })
        );
      }

      const newCategoriesFormik = shouldAddLastId
        ? [...productCategoriesId, lastIdCategory]
        : productCategoriesId;

      setCategoriesCurrent(prev =>
        shouldAddLastId ? [...prev, cateSelectedInDialog] : prev
      );
      setFieldValue('product_categories', newCategoriesFormik);
      setCateSelectedInDialog([]);
    }
  }, [cateSelectedInDialog]);

  useEffect(() => {
    if (brandSelected?.id && brandSelected?.product_categories?.length) {
      const productCategories: any = Array.from(
        brandSelected?.product_categories
      );

      let newCategoriesCurrent: any = [];
      for (let i = 0; i < productCategories?.length; i++) {
        const { parent_tree, ...res } = productCategories[i];

        newCategoriesCurrent.push([...parent_tree, res]);
      }

      setCategoriesCurrent(newCategoriesCurrent);
    }
  }, []);

  const handleClickRemoveCategory = (category, idxSelected) => {
    const lastIdCategory = category[category?.length - 1]?.id?.toString();

    const newCategoriesFormik = values.product_categories?.filter(
      item => item.toString() !== lastIdCategory
    );

    setFieldValue('product_categories', newCategoriesFormik);
    setCategoriesCurrent(prev =>
      prev.filter((_, idxPrev) => idxPrev !== idxSelected)
    );
  };

  const handleClickOpenDialogCategories = from => {
    if (categoriesCurrent?.length > 0 && from === 'boxIndustry') return;

    setOpenCategories(true);
    setFieldTouched('product_categories', true);
  };

  const renderTextInChip = category => {
    const listText: string[] = category.map(item => item.text);

    return listText.join(' > ');
  };

  return (
    <>
      <Box className={classes.addCategories}>
        {!isBrandApproved && (
          <IconButton
            color="primary"
            size="small"
            onClick={handleClickOpenDialogCategories}
            disabled={isLoadingSubmit}
          >
            <AddIcon />
          </IconButton>
        )}
      </Box>
      <Box
        onClick={() => handleClickOpenDialogCategories('boxIndustry')}
        className={classes.boxIndustry}
        sx={{ cursor: cursor }}
      >
        {categoriesCurrent.length
          ? categoriesCurrent.map((category, idx) => (
              <Tooltip
                key={`${category}${idx}`}
                title={renderTextInChip(category)}
              >
                <Chip
                  sx={{ maxWidth: '100%' }}
                  label={
                    <Box display="flex" gap="6px">
                      <Typography className={classes.textChipCategory}>
                        {renderTextInChip(category)}
                      </Typography>

                      {!isBrandApproved && (
                        <i
                          onClick={() => {
                            if (isLoadingSubmit) return;
                            handleClickRemoveCategory(category, idx);
                          }}
                          style={{ fontSize: 15, cursor: 'pointer' }}
                          className="fa-light fa-circle-xmark"
                        ></i>
                      )}
                    </Box>
                  }
                />
              </Tooltip>
            ))
          : null}
      </Box>
      {!!touched.product_categories && !!errors.product_categories && (
        <FormHelperText
          error={touched.product_categories && !!errors.product_categories}
          sx={{ fontSize: 13, color: 'red' }}
        >
          {touched.product_categories && errors.product_categories}
        </FormHelperText>
      )}

      {openCategories && (
        <DialogCategories
          open={openCategories}
          handleClose={() => setOpenCategories(false)}
          categories={cateSelectedInDialog}
          setCategories={setCateSelectedInDialog}
        />
      )}
    </>
  );
};

export default Categories;
