/**
 * Raiz que desce da borda superior da seção, como se a linha entre a seção clara
 * e a navy fosse o chão. O desenho vem de /brand/svg/raiz.svg, usado como máscara
 * para herdar a cor da paleta. Decorativa e de baixo contraste.
 */
export function RaizDecorativa() {
  return <span aria-hidden="true" className="raiz-decorativa pointer-events-none absolute left-1/2 top-0 -translate-x-1/2" />
}
