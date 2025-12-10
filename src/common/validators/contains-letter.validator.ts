import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export const ContainsLetter = (validationOptions?: ValidationOptions) => {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'containsLetter',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return typeof value === 'string' && /[a-zA-Z]/.test(value);
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must contain at least one letter`;
        },
      },
    });
  };
}
