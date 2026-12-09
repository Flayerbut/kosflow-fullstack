"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTransaksiDto = void 0;
const class_validator_1 = require("class-validator");
class CreateTransaksiDto {
    tanggal;
    jenis;
    kategori;
    nominal;
    metode;
    catatan;
}
exports.CreateTransaksiDto = CreateTransaksiDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateTransaksiDto.prototype, "tanggal", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['pemasukan', 'pengeluaran']),
    __metadata("design:type", String)
], CreateTransaksiDto.prototype, "jenis", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateTransaksiDto.prototype, "kategori", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateTransaksiDto.prototype, "nominal", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['Tunai', 'Transfer', 'E-wallet']),
    __metadata("design:type", String)
], CreateTransaksiDto.prototype, "metode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateTransaksiDto.prototype, "catatan", void 0);
//# sourceMappingURL=create-transaksi.dto.js.map