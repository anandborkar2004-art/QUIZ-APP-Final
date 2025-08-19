import 'semantic-ui-css/semantic.min.css'; // Import semantic-ui-css first
import 'sweetalert2/dist/sweetalert2.min.css'; // Import sweetalert2 CSS second
import React, { Fragment } from 'react';
import PropTypes from 'prop-types';

import Header from '../Header';

const Layout = ({ children }) => {
  return (
    <Fragment>
      <Header />
      <main>{children}</main>
    </Fragment>
  );
};

Layout.propTypes = {
  children: PropTypes.node,
};

export default Layout;
