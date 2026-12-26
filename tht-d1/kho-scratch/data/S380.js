makeLesson("S380", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Thưởng",
        0
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "set",
        "Đôi",
        0
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "say",
        "Chọn bông"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Giọt",
        2
      ],
      [
        "send",
        "Hái"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Giọt",
        3
      ],
      [
        "send",
        "Hái"
      ]
    ],
    [
      0,
      [
        "receive",
        "Hái"
      ],
      [
        "set",
        "Đôi",
        0
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Thưởng"
          ],
          1
        ],
        [
          [
            "set",
            "Đôi",
            [
              "var",
              "Giọt"
            ]
          ],
          [
            "set",
            "Thưởng",
            0
          ]
        ],
        [
          [
            "set",
            "Thưởng",
            [
              "random",
              0,
              1
            ]
          ]
        ]
      ],
      [
        "set",
        "Lượt",
        [
          "+",
          [
            "var",
            "Giọt"
          ],
          [
            "var",
            "Đôi"
          ]
        ]
      ],
      [
        "add",
        "Mật",
        [
          "var",
          "Lượt"
        ]
      ],
      [
        "send",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Mật ",
          [
            "var",
            "Lượt"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đôi"
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Thưởng",
    "Mật",
    "Giọt",
    "Đôi",
    "Lượt"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Giọt"
  ],
  "bugs": [
    {
      "path": [
        3,
        3,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đôi",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Thưởng": 0,
    "Đôi": 3,
    "Lượt": 6,
    "say": "Mật 6",
    "thirdWear": 2
  },
  "hint": "Không nhân đôi:Đặt Đôi thành 0 trong nhánh thưởng.",
  "positions": [
    [
      -30,
      30
    ],
    [
      120,
      -60
    ],
    [
      -100,
      -55
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    48
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Hoa để lấy 2 mật hoặc Bướm để lấy 3 mật. Sau lượt thường, máy chọn ngẫu nhiên có/không thưởng cho lượt kế. Khi Thưởng=1, lượt tiếp được nhân đôi rồi thưởng về 0. Bảng Đôi ghi riêng mật cộng thêm; Lượt là mật vừa nhận.",
    "call": "Báo phần mật được thưởng riêng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "seek": {
              "actor": 2,
              "var": "Thưởng",
              "value": 1
            }
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Thưởng": 0,
          "Đôi": 3,
          "Lượt": 6,
          "say": "Mật 6",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "seek": {
              "actor": 1,
              "var": "Thưởng",
              "value": 1
            }
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Thưởng": 0,
          "Đôi": 2,
          "Lượt": 4,
          "say": "Mật 4",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "seek": {
              "actor": 2,
              "var": "Thưởng",
              "value": 1
            }
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Đôi": 0,
          "Lượt": 2,
          "say": "Mật 2",
          "thirdWear": 1
        }
      }
    ]
  }
});
