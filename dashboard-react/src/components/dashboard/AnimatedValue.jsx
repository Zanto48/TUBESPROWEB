import useCountUp from '../../hooks/useCountUp.js'

export default function AnimatedValue({ value, duration = 650 }) {
  return useCountUp(value, duration)
}
