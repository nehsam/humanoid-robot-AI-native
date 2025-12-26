import React from 'react';
import TranslateButton from '../../components/TranslateButton/TranslateButton';

export default function DocItemFooter({children}: {children?: any}) {
  return (
    <div className="docItemFooter">
      <div className="docItemFooterInner">
        {children}
      </div>
    </div>
  );
}
