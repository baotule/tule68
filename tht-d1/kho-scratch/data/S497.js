makeLesson("S497", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Xếp"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "var",
          "Món"
        ],
        [
          [
            "set",
            "Lớp",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Đơn"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Thầy",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Đơn"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Trùng",
            0
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Thầy"
              ],
              [
                "var",
                "Thầy1"
              ]
            ],
            [
              [
                "set",
                "Trùng",
                1
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Thầy"
              ],
              [
                "var",
                "Thầy2"
              ]
            ],
            [
              [
                "set",
                "Trùng",
                1
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Trùng"
              ],
              1
            ],
            [
              [
                "add",
                "Đổi",
                1
              ],
              [
                "push",
                0,
                "Dãy"
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Lớp"
                  ],
                  [
                    "var",
                    "Còn"
                  ]
                ],
                [
                  [
                    "add",
                    "Đổi",
                    1
                  ],
                  [
                    "push",
                    0,
                    "Dãy"
                  ]
                ],
                [
                  [
                    "add",
                    "Xếp",
                    1
                  ],
                  [
                    "add",
                    "Còn",
                    [
                      "-",
                      0,
                      [
                        "var",
                        "Lớp"
                      ]
                    ]
                  ],
                  [
                    "push",
                    1,
                    "Dãy"
                  ],
                  [
                    "either",
                    [
                      "=",
                      [
                        "var",
                        "Thầy1"
                      ],
                      0
                    ],
                    [
                      [
                        "set",
                        "Thầy1",
                        [
                          "var",
                          "Thầy"
                        ]
                      ]
                    ],
                    [
                      [
                        "set",
                        "Thầy2",
                        [
                          "var",
                          "Thầy"
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Chốt"
      ],
      [
        "say",
        [
          "join",
          "Xếp ",
          [
            "var",
            "Xếp"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Còn",
        10
      ],
      [
        "set",
        "Xếp",
        0
      ],
      [
        "set",
        "Đổi",
        0
      ],
      [
        "set",
        "Thầy1",
        0
      ],
      [
        "set",
        "Thầy2",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Món",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Đơn"
      ],
      [
        "go",
        -40,
        -10
      ],
      [
        "say",
        "Chọn lớp"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Món"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Xếp"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "push",
        4,
        "Đơn"
      ],
      [
        "push",
        1,
        "Đơn"
      ],
      [
        "add",
        "Món",
        1
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "push",
        3,
        "Đơn"
      ],
      [
        "push",
        2,
        "Đơn"
      ],
      [
        "add",
        "Món",
        1
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "push",
        2,
        "Đơn"
      ],
      [
        "push",
        1,
        "Đơn"
      ],
      [
        "add",
        "Món",
        1
      ]
    ],
    [
      2,
      [
        "receive",
        "Chốt"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Đổi"
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        130,
        -40
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Còn",
    "Xếp",
    "Đổi",
    "i",
    "Lớp",
    "Thầy",
    "Trùng",
    "Thầy1",
    "Thầy2",
    "Giờ",
    "Món"
  ],
  "lists": {
    "Dãy": [],
    "Đơn": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Lớp",
    "Thầy",
    "Trùng",
    "Món"
  ],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Còn",
        6
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Còn": 3,
    "Xếp": 2,
    "Đổi": 1,
    "Thầy1": 1,
    "Thầy2": 2,
    "Giờ": 1,
    "Món": 3,
    "list": "1,1,0",
    "say": "Xếp 2",
    "x": -40,
    "startX": -40
  },
  "hint": "Phòng còn sáu:Đổi số máy của phòng từ 10 thành 6.",
  "positions": [
    [
      -40,
      -10
    ],
    [
      90,
      30
    ],
    [
      -140,
      70
    ],
    [
      130,
      -40
    ],
    [
      -20,
      50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    40,
    40
  ],
  "layers": [
    5,
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Sách, Rô-bốt hoặc Trường học để gửi đơn, rồi bấm Bạn nhỏ. Sách cần 4 máy và thầy 1, rô-bốt cần 3 máy và thầy 2, trường cần 2 máy nhưng trùng thầy 1. Đủ máy và thầy chưa có tiết thì được xếp. Chưa chọn thì được nhắc.",
    "call": "Bảng phòng máy kèm các lớp cần đổi tiết",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Còn": 3,
          "Xếp": 2,
          "Đổi": 1,
          "Thầy1": 1,
          "Thầy2": 2,
          "Giờ": 1,
          "Món": 3,
          "list": "1,1,0",
          "say": "Xếp 2",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Còn": 3,
          "Xếp": 2,
          "Đổi": 0,
          "Thầy1": 1,
          "Thầy2": 2,
          "Giờ": 0,
          "Món": 2,
          "list": "1,1",
          "say": "Xếp 2",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Còn": 10,
          "Xếp": 0,
          "Đổi": 0,
          "Thầy1": 0,
          "Thầy2": 0,
          "Giờ": 0,
          "Món": 0,
          "list": "",
          "say": "Chưa chọn",
          "x": -40,
          "startX": -40
        }
      }
    ]
  },
  "printBreak": {
    "1": 4
  }
});
