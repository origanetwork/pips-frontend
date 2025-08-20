"use client"
import React from 'react';
import styled from 'styled-components';
import Link from 'next/link';


const StyledWrapper = styled.div`
  .button {
    line-height: 1;
    text-decoration: none;
    display: inline-flex;
    border: none;
    cursor: pointer;
    align-items: center;
    gap: 0.75rem;
    background-color: var(--clr);
    color: #fff;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    padding-left: 20px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background-color 0.3s;
  }

  .button__icon-wrapper {
    flex-shrink: 0;
    width: 25px;
    height: 25px;
    position: relative;
    color: var(--clr);
    background-color: #fff;
    border-radius: 50%;
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .button:hover {
    background-color: #000;
  }

  .button:hover .button__icon-wrapper {
    color: #000;
  }

  .button__icon-svg--copy {
    position: absolute;
    transform: translate(-150%, 150%);
  }

  .button:hover .button__icon-svg:first-child {
    transition: transform 0.3s ease-in-out;
    transform: translate(150%, -150%);
  }

  .button:hover .button__icon-svg--copy {
    transition: transform 0.3s ease-in-out 0.1s;
    transform: translate(0);
  }

  /* Gradient variant support */
  .button.gradient {
    background: linear-gradient(90deg, var(--from), var(--to));
  }

  .button.gradient:hover {
    filter: brightness(0.95);
    background: linear-gradient(90deg, var(--from), var(--to));
  }
`;

type ButtonProps = {
  label?: string;
  variant?: 'solid' | 'gradient';
  color?: string; // for solid variant
  fromColor?: string; // gradient start
  toColor?: string; // gradient end
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

const Button: React.FC<ButtonProps> = ({
  label = 'Explore All',
  variant = 'solid',
  color = '#7808d0',
  fromColor = '#4f46e5',
  toColor = '#7c3aed',
  onClick,
  href,
  className = '',
  type = 'button',
}) => {
  const styleVars =
    variant === 'gradient'
      ? ({ '--from': fromColor, '--to': toColor, '--clr': toColor } as React.CSSProperties)
      : ({ '--clr': color } as React.CSSProperties);

  const classes = `button ${variant === 'gradient' ? 'gradient' : ''} ${className}`.trim();

  const Content = (
    <>
      <span className="button__icon-wrapper">
        <svg viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="button__icon-svg" width={10}>
          <path d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 14 15" fill="none" width={10} xmlns="http://www.w3.org/2000/svg" className="button__icon-svg button__icon-svg--copy">
          <path d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z" fill="currentColor" />
        </svg>
      </span>
      {label}
    </>
  );

  return (
    <StyledWrapper>
      {href ? (
        <Link href={href} className={classes} style={styleVars} onClick={onClick} aria-label={label}>
          {Content}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={classes} style={styleVars} aria-label={label}>
          {Content}
        </button>
      )}
    </StyledWrapper>
  );
}



export default Button;
