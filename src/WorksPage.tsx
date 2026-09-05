import React from 'react';
import PortfolioGridPage from './pages/PortfolioGridPage';

export default function WorksPage(props: {
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  openContactModal?: (serviceTitle?: string) => void;
}) {
  return <PortfolioGridPage {...props} />;
}
