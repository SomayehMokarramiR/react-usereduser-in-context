import {
  FIRSTNAME,
  LASTNAME,
  EMAIL,
  BIRTH_DATE,
  PHONE,
  GENDER,
  NATIONALITY,
  MARITAL_STATUS,
  SET_PRODUCTS,
} from "./../actions/user";

const userReducer = (user, action) => {
  switch (action.type) {
    case FIRSTNAME: {
      return {
        ...user,
        firstName: action.payload,
      };
    }
    case LASTNAME: {
      return {
        ...user,
        lastName: action.payload,
      };
    }
    case EMAIL: {
      return {
        ...user,
        email: action.payload,
      };
    }
    case PHONE: {
      return {
        ...user,
        phone: action.payload,
      };
    }
    case BIRTH_DATE: {
      return {
        ...user,
        birthDate: action.payload,
      };
    }
    case GENDER: {
      return {
        ...user,
        gender: action.payload,
      };
    }
    case NATIONALITY: {
      return {
        ...user,
        nationality: action.payload,
      };
    }
    case MARITAL_STATUS: {
      return {
        ...user,
        maritalStatus: action.payload,
      };
    }

    case SET_PRODUCTS: {
      return {
        ...user,
        products: action.payload,
      };
    }

    default: {
      return user;
    }
  }
};

export default userReducer;
