"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMessageDto = exports.SendMessageDto = exports.UpdateContactDto = exports.CreateContactDto = exports.UpdateDealStatusDto = exports.CreateDealDto = exports.CreateStageDto = exports.CreatePipelineDto = exports.RegisterDto = exports.LoginDto = exports.Role = void 0;
var Role;
(function (Role) {
    Role["SUPERADMIN"] = "SUPERADMIN";
    Role["ADMIN"] = "ADMIN";
    Role["USER"] = "USER";
    Role["AGENT"] = "AGENT";
})(Role || (exports.Role = Role = {}));
class LoginDto {
}
exports.LoginDto = LoginDto;
class RegisterDto {
}
exports.RegisterDto = RegisterDto;
class CreatePipelineDto {
}
exports.CreatePipelineDto = CreatePipelineDto;
class CreateStageDto {
}
exports.CreateStageDto = CreateStageDto;
class CreateDealDto {
}
exports.CreateDealDto = CreateDealDto;
class UpdateDealStatusDto {
}
exports.UpdateDealStatusDto = UpdateDealStatusDto;
class CreateContactDto {
}
exports.CreateContactDto = CreateContactDto;
class UpdateContactDto {
}
exports.UpdateContactDto = UpdateContactDto;
class SendMessageDto {
}
exports.SendMessageDto = SendMessageDto;
class CreateMessageDto extends SendMessageDto {
}
exports.CreateMessageDto = CreateMessageDto;
//# sourceMappingURL=index.js.map