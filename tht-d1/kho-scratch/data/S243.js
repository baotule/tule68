makeLesson("S243", {
  "scripts": [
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
        "Sàn",
        13
      ],
      [
        "set",
        "Chia",
        5
      ],
      [
        "set",
        "Dư",
        4
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "set",
        "Bỏ",
        0
      ],
      [
        "set",
        "Trúng",
        0
      ],
      [
        "set",
        "Loại",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Lớn"
      ],
      [
        "wipe",
        "Khớp"
      ],
      [
        "push",
        9,
        "Dãy"
      ],
      [
        "push",
        12,
        "Dãy"
      ],
      [
        "push",
        14,
        "Dãy"
      ],
      [
        "push",
        15,
        "Dãy"
      ],
      [
        "push",
        18,
        "Dãy"
      ],
      [
        "push",
        21,
        "Dãy"
      ],
      [
        "say",
        "Mở gợi ý"
      ]
    ],
    [
      0,
      [
        "click"
      ],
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
            "Lọc"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lọc"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "M",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "M"
              ],
              [
                "var",
                "Sàn"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "M"
                ],
                "Lớn"
              ],
              [
                "add",
                "Giữ",
                1
              ]
            ],
            [
              [
                "add",
                "Bỏ",
                1
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Lớn"
        ],
        [
          [
            "set",
            "M",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Lớn"
            ]
          ],
          [
            "set",
            "R",
            [
              "mod",
              [
                "var",
                "M"
              ],
              [
                "var",
                "Chia"
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "R"
              ],
              [
                "var",
                "Dư"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "M"
                ],
                "Khớp"
              ],
              [
                "add",
                "Trúng",
                1
              ]
            ],
            [
              [
                "add",
                "Loại",
                1
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "length",
            "Khớp"
          ],
          1
        ],
        [
          [
            "set",
            "Số",
            [
              "item",
              1,
              "Khớp"
            ]
          ],
          [
            "send",
            "Hiện"
          ]
        ],
        [
          [
            "say",
            "Còn thiếu"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        120,
        40
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "say",
        [
          "join",
          "Số ",
          [
            "var",
            "Số"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Số"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      4,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Thẻ",
        [
          "var",
          "Số"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Sàn",
    "Chia",
    "Dư",
    "i",
    "M",
    "R",
    "Giữ",
    "Bỏ",
    "Trúng",
    "Loại",
    "Số",
    "Giờ",
    "Thẻ"
  ],
  "lists": {
    "Dãy": [],
    "Lớn": [],
    "Khớp": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "M",
    "R"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "condition",
      "wrong": [
        "set",
        "Sàn",
        16
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sàn": 13,
    "Chia": 5,
    "Dư": 4,
    "Giữ": 4,
    "Bỏ": 2,
    "Trúng": 1,
    "Loại": 3,
    "Số": 14,
    "Giờ": 14,
    "Thẻ": 14,
    "list": "9,12,14,15,18,21",
    "Khóa": 1,
    "say": "Số 14"
  },
  "hint": "Sàn quá cao:Đổi Sàn từ 13 thành 16.",
  "positions": [
    [
      -20,
      20
    ],
    [
      120,
      40
    ],
    [
      -25,
      -100
    ],
    [
      85,
      -120
    ],
    [
      172,
      -58
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36,
    36
  ],
  "layers": [
    5,
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "click",
    "target": 0,
    "taps": 2,
    "guide": "Bấm Thẻ số để mở hai gợi ý. Trước hết loại số không lớn hơn 13. Trong số còn lại chỉ giữ số chia 5 dư 4. Còn một số thì đó là thẻ bí mật.",
    "call": "Hiện số bí mật hoặc gợi ý còn thiếu",
    "alt": 4
  },
  "varPositions": {
    "Sàn": [
      6,
      6
    ],
    "Chia": [
      6,
      34
    ],
    "Dư": [
      6,
      62
    ],
    "Giữ": [
      6,
      90
    ],
    "Bỏ": [
      6,
      118
    ],
    "Trúng": [
      6,
      146
    ],
    "Loại": [
      6,
      174
    ],
    "Số": [
      6,
      202
    ],
    "Giờ": [
      6,
      230
    ],
    "Thẻ": [
      6,
      258
    ]
  },
  "printBreak": {
    "2": 4
  }
});
