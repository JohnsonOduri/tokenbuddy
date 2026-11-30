import type { MockImageSource } from '@/src/types/availability';

type MockImages = {
  doctorArjun: MockImageSource;
  doctorAnanya: MockImageSource;
  doctorMeera: MockImageSource;
  doctorVikram: MockImageSource;
  hospitalApollo: MockImageSource;
  hospitalYashoda: MockImageSource;
  hospitalKims: MockImageSource;
  hospitalAsterPrime: MockImageSource;
  featuredCare: MockImageSource;
};

export const mockImages: MockImages = {
  doctorArjun: require('../../assets/mockdata/images/doctor-arjun-mehta.jpg'),
  doctorAnanya: require('../../assets/mockdata/images/doctor-ananya-rao.jpg'),
  doctorMeera: require('../../assets/mockdata/images/doctor-meera-reddy.jpg'),
  doctorVikram: require('../../assets/mockdata/images/doctor-vikram-nair.jpg'),
  hospitalApollo: require('../../assets/mockdata/images/hospital-apollo.jpg'),
  hospitalYashoda: require('../../assets/mockdata/images/hospital-yashoda.jpg'),
  hospitalKims: require('../../assets/mockdata/images/hospital-kims.jpg'),
  hospitalAsterPrime: require('../../assets/mockdata/images/hospital-aster-prime.jpg'),
  featuredCare: require('../../assets/mockdata/images/home-featured-care.jpg'),
};
