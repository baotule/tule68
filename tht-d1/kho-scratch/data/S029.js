makeLesson("S029", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "penColor",
        "#e8b044"
      ],
      [
        "width",
        3
      ],
      [
        "go",
        -90,
        -135
      ],
      [
        "set",
        "Đã",
        0
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        "Hoa"
      ],
      [
        "send",
        "Nối"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        "Hoa phải"
      ],
      [
        "send",
        "Nối"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        "Hoa trên"
      ],
      [
        "send",
        "Nối"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nối"
      ],
      [
        "if",
        [
          "và",
          [
            "<",
            [
              "var",
              "Đã"
            ],
            3
          ],
          [
            "not",
            [
              "contains",
              [
                "var",
                "Chọn"
              ],
              "Dãy"
            ]
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Đã"
              ],
              0
            ],
            [
              [
                "set",
                "Đầu",
                [
                  "var",
                  "Chọn"
                ]
              ],
              [
                "goMouse",
                [
                  "var",
                  "Chọn"
                ]
              ],
              [
                "down"
              ]
            ],
            [
              [
                "add",
                "Dài",
                [
                  "distance",
                  [
                    "var",
                    "Chọn"
                  ]
                ]
              ],
              [
                "goMouse",
                [
                  "var",
                  "Chọn"
                ]
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "add",
            "Đã",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Đã"
              ],
              3
            ],
            [
              [
                "add",
                "Dài",
                [
                  "distance",
                  [
                    "var",
                    "Đầu"
                  ]
                ]
              ],
              [
                "goMouse",
                [
                  "var",
                  "Đầu"
                ]
              ],
              [
                "up"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đã",
    "Dài",
    "Chọn",
    "Đầu"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn",
    "Đầu"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        3,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "go",
        0,
        -60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã": 3,
    "Dài": 480,
    "x": -90,
    "y": -60,
    "penLength": 480
  },
  "hint": "Tam giác mới:Kéo tâm hoa trên trong trình sửa, kiểm chu vi mới.",
  "positions": [
    [
      -90,
      -135
    ],
    [
      170,
      -130
    ],
    [
      -90,
      -60
    ],
    [
      90,
      -60
    ],
    [
      0,
      60
    ]
  ],
  "upright": true,
  "sizes": [
    20,
    24,
    65,
    65,
    65
  ],
  "layers": [
    5,
    1,
    2,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm ba hoa theo thứ tự tùy chọn. Hoa đầu đặt Ong vào tâm, hai hoa sau nối nét từ tâm trước. Chạm lại hoa đã chọn không thêm lượt. Đủ ba hoa, Ong về tâm hoa đầu và hiện tổng độ dài từng đoạn. Bướm xóa lượt.",
    "call": "Hiện chu vi vườn vừa bay",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Đã": 3,
          "Dài": 480,
          "x": -90,
          "y": -60,
          "penLength": 480
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã": 2,
          "Dài": 180,
          "x": 90,
          "y": -60,
          "penLength": 180
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Đã": 3,
          "Dài": 480,
          "x": 90,
          "y": -60,
          "penLength": 480
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đã": 0,
          "Dài": 0,
          "x": -90,
          "y": -135,
          "penLength": 0
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
