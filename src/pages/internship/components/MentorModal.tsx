import React from 'react';
import { Modal, Form, Select } from 'antd';

interface MentorModalProps {
  open: boolean;
  form: any;
  onClose: () => void;
  onConfirm: () => void;
}

const MentorModal: React.FC<MentorModalProps> = ({
  open,
  form,
  onClose,
  onConfirm
}) => {
  return (
    <Modal
      title="分配实习导师"
      open={open}
      onOk={onConfirm}
      onCancel={onClose}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="mentor" label="选择校外实习导师" rules={[{ required: true, message: '请选择导师' }]}>
          <Select placeholder="请选择导师">
            <Select.Option value="张老师">张老师</Select.Option>
            <Select.Option value="李老师">李老师</Select.Option>
            <Select.Option value="王老师">王老师</Select.Option>
            <Select.Option value="赵老师">赵老师</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default MentorModal;
