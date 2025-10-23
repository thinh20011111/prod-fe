import React from 'react';

interface TabPanelProps {
  children: React.ReactNode;
  value: string;
  index: string;
}
export default function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ height: '100%', flex: 1 }}
      {...other}
    >
      {value === index && children}
    </div>
  );
}
